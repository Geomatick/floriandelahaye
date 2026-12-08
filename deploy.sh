#!/bin/bash
# ═════════════════════════════════════════════════════════════════════════════
#  Déploiement de floriandelahaye.com — serveur Debian partagé avec immotaptap.
#  Toute la configuration vient du .env à la racine (GIT_TOKEN compris).
#
#  Installation initiale (une seule fois), dans /var/www comme les autres applications :
#    sudo mkdir -p /var/www/floriandelahaye && sudo chown "$USER": /var/www/floriandelahaye
#    git clone https://<GIT_TOKEN>@github.com/Geomatick/floriandelahaye.git /var/www/floriandelahaye
#    cd /var/www/floriandelahaye && git remote set-url origin https://github.com/Geomatick/floriandelahaye.git
#    cp .env.example .env && nano .env
#    bash deploy.sh --apache        # build + démarrage + vhost Apache + certificat
#
#  Mises à jour :
#    bash deploy.sh                 # git pull, build, migrations, seed, redémarrage
#
#  Options :
#    --apache    installe / met à jour le vhost Apache (sudo) et le certificat Let's Encrypt
#    --no-pull   ne récupère pas le code (déploie l'état local du dépôt)
#    --check     vérifie seulement .env et les ports, sans rien modifier
# ═════════════════════════════════════════════════════════════════════════════
set -euo pipefail

DEPLOY_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DEPLOY_DIR"

DO_APACHE=0; DO_PULL=1; CHECK_ONLY=0
for arg in "$@"; do
  case "$arg" in
    --apache) DO_APACHE=1 ;;
    --no-pull) DO_PULL=0 ;;
    --check) CHECK_ONLY=1 ;;
    -h|--help) sed -n '2,20p' "$0"; exit 0 ;;
    *) echo "Option inconnue : $arg (voir --help)"; exit 1 ;;
  esac
done

die() { echo "ERREUR : $*" >&2; exit 1; }
step() { echo; echo "=== $* ==="; }

# Lecture d'une variable du .env sans l'exécuter (guillemets englobants retirés).
env_get() {
  grep -E "^$1=" .env 2>/dev/null | tail -1 | cut -d'=' -f2- | sed -E 's/^"(.*)"$/\1/; s/^'"'"'(.*)'"'"'$/\1/' || true
}

SUDO=""; [ "$(id -u)" = 0 ] || SUDO="sudo"

# ─── Vérification du .env ─────────────────────────────────────────────────────
step "Vérification du fichier .env"
[ -f .env ] || die "fichier .env manquant dans $DEPLOY_DIR (cp .env.example .env puis le remplir)."
for var in DATABASE_URL SITE_URL WEB_PORT API_PORT GIT_TOKEN; do
  [ -n "$(env_get "$var")" ] || die "$var absent ou vide dans .env"
done
WEB_PORT=$(env_get WEB_PORT); API_PORT=$(env_get API_PORT)
API_PREFIX=$(env_get API_PREFIX); API_PREFIX=${API_PREFIX:-api}
GIT_REPO=$(env_get GIT_REPO); GIT_REPO=${GIT_REPO:-github.com/Geomatick/floriandelahaye.git}
GIT_BRANCH=$(env_get GIT_BRANCH); GIT_BRANCH=${GIT_BRANCH:-main}
[[ "$WEB_PORT" =~ ^[0-9]+$ && "$API_PORT" =~ ^[0-9]+$ ]] || die "WEB_PORT et API_PORT doivent être des nombres."
[ "$WEB_PORT" != "$API_PORT" ] || die "WEB_PORT et API_PORT doivent être différents."
echo ".env OK (web : $WEB_PORT, API : $API_PORT)"

# ─── Phase 1 : récupération du code, puis relance avec le script à jour ───────
if [ "${RESTARTED:-0}" != "1" ] && [ "$DO_PULL" = 1 ] && [ "$CHECK_ONLY" = 0 ]; then
  step "Récupération du code ($GIT_REPO, branche $GIT_BRANCH)"
  GIT_TOKEN=$(env_get GIT_TOKEN)
  # Le jeton n'est passé qu'en ligne de commande : il n'est jamais écrit dans .git/config.
  git -c credential.helper= pull --ff-only "https://x-access-token:${GIT_TOKEN}@${GIT_REPO}" "$GIT_BRANCH" \
    || die "git pull a échoué (jeton GIT_TOKEN expiré ? modifications locales ?)."
  unset GIT_TOKEN
  exec env RESTARTED=1 bash "$0" "$@"
fi

# ─── Ports : le serveur héberge d'autres applications ─────────────────────────
# immotaptap 3010/3011, gîte 3001-3003, GeoServer 8080, PostgreSQL 5432…
step "Vérification des ports $WEB_PORT et $API_PORT"
OUR_CONTAINERS=$(docker compose ps -q 2>/dev/null || true)
port_owner() { # affiche le processus qui écoute sur le port (vide si libre)
  ss -ltnpH "sport = :$1" 2>/dev/null | head -1
}
for port in "$WEB_PORT" "$API_PORT"; do
  # 1. Réservé par le vhost Apache d'une autre application (même arrêtée) ?
  OTHER_VHOST=$(grep -rlE "127\.0\.0\.1:${port}([/ ]|$)" /etc/apache2/sites-enabled/ 2>/dev/null | grep -v floriandelahaye || true)
  [ -z "$OTHER_VHOST" ] || die "le port $port est utilisé par un autre vhost Apache : $OTHER_VHOST. Changer WEB_PORT/API_PORT dans .env."

  # 2. Déjà en écoute ?
  OWNER=$(port_owner "$port")
  if [ -n "$OWNER" ]; then
    if [ -n "$OUR_CONTAINERS" ]; then
      echo "Port $port en écoute : conteneurs floriandelahaye déjà démarrés, ils vont être remplacés."
    else
      die "le port $port est déjà pris par un autre programme :
  $OWNER
Détail : sudo ss -ltnp | grep ':$port' — choisir un port libre dans .env (WEB_PORT/API_PORT)."
    fi
  else
    echo "Port $port libre."
  fi
done

[ "$CHECK_ONLY" = 0 ] || { echo; echo "Vérifications terminées (--check)."; exit 0; }

# ─── Phase 2 : build, migrations, contenu, redémarrage ────────────────────────
step "Build des images Docker"
docker compose build --pull

step "Migrations Prisma"
docker compose run --rm --no-deps api npx prisma migrate deploy

step "Contenu du site (CV, publications, articles)"
docker compose run --rm --no-deps api node dist/seed/seed.js

step "Redémarrage des conteneurs"
docker compose up -d --force-recreate --remove-orphans

step "Vérification"
wait_for() { # url, nom
  for _ in $(seq 1 45); do
    curl -sf -o /dev/null "$1" && { echo "$2 en ligne ($1)."; return 0; }
    sleep 2
  done
  die "$2 ne répond pas sur $1 — docker compose logs $3"
}
wait_for "http://127.0.0.1:${API_PORT}/${API_PREFIX}/health" "API" api
wait_for "http://127.0.0.1:${WEB_PORT}/" "Site" web

# ─── Apache + certificat (option --apache) ────────────────────────────────────
if [ "$DO_APACHE" = 1 ]; then
  step "Apache : vhost floriandelahaye.com"
  SITES=/etc/apache2/sites-available
  BACKUP=/root/apache-floriandelahaye-backup
  DOMAIN=floriandelahaye.com
  CERT_DIR=/etc/letsencrypt/live/$DOMAIN
  TMP_CONF=$(mktemp)
  # Ports du .env reportés dans le vhost.
  sed -e "s#127.0.0.1:3060#127.0.0.1:${WEB_PORT}#g" -e "s#127.0.0.1:3061/api#127.0.0.1:${API_PORT}/${API_PREFIX}#g" \
      -e "s#ProxyPass        /api #ProxyPass        /${API_PREFIX} #; s#ProxyPassReverse /api #ProxyPassReverse /${API_PREFIX} #" \
      apache/floriandelahaye.conf > "$TMP_CONF"

  $SUDO a2enmod -q proxy proxy_http headers rewrite ssl

  # Un ancien floriandelahaye.conf (WordPress) qui ne vient pas de ce dépôt est sauvegardé avant d'être remplacé.
  if [ -f "$SITES/floriandelahaye.conf" ] && ! grep -q "deploy.sh --apache" "$SITES/floriandelahaye.conf"; then
    $SUDO mkdir -p "$BACKUP"
    $SUDO cp -n "$SITES/floriandelahaye.conf" "$BACKUP/floriandelahaye.conf.wordpress"
    echo "Ancien floriandelahaye.conf sauvegardé dans $BACKUP"
  fi

  # Anciens vhosts du domaine (site WordPress) : sauvegardés puis désactivés.
  OLD_SITES=$(grep -lE "Server(Name|Alias).*\b(www\.)?${DOMAIN//./\\.}\b" /etc/apache2/sites-enabled/* 2>/dev/null \
    | xargs -r -n1 basename | grep -vx "floriandelahaye.conf" || true)
  for site in $OLD_SITES; do
    $SUDO mkdir -p "$BACKUP"
    $SUDO cp -n "$SITES/$site" "$BACKUP/" 2>/dev/null || true
    $SUDO a2dissite -q "${site%.conf}"
    echo "Ancien vhost désactivé : $site (sauvegarde dans $BACKUP)"
  done

  reload_or_rollback() {
    if ! $SUDO apache2ctl configtest; then
      echo "Configuration Apache invalide : retour arrière."
      $SUDO a2dissite -q floriandelahaye || true
      for site in $OLD_SITES; do $SUDO a2ensite -q "${site%.conf}"; done
      $SUDO apache2ctl configtest && $SUDO systemctl reload apache2
      die "vhost floriandelahaye non installé."
    fi
    $SUDO systemctl reload apache2
  }

  if ! $SUDO test -f "$CERT_DIR/fullchain.pem"; then
    # Pas encore de certificat : vhost HTTP seul, puis Certbot (le DNS doit pointer ici).
    echo "Certificat absent : obtention via Certbot (le DNS de $DOMAIN et www.$DOMAIN doit pointer vers ce serveur)."
    sed '/^<IfModule mod_ssl.c>/,$d' "$TMP_CONF" | sed '/RewriteCond %{REQUEST_URI}/,/RewriteRule/d' \
      | $SUDO tee "$SITES/floriandelahaye.conf" >/dev/null
    $SUDO a2ensite -q floriandelahaye
    reload_or_rollback
    command -v certbot >/dev/null || die "certbot absent : sudo apt install certbot python3-certbot-apache"
    $SUDO certbot certonly --apache --non-interactive --agree-tos --keep-until-expiring \
      -d "$DOMAIN" -d "www.$DOMAIN" || die "Certbot a échoué (DNS ?). Le site reste servi en HTTP."
  fi

  $SUDO cp "$TMP_CONF" "$SITES/floriandelahaye.conf"
  rm -f "$TMP_CONF"
  $SUDO a2ensite -q floriandelahaye
  reload_or_rollback
  echo "Apache rechargé : https://$DOMAIN"
fi

# ─── Nettoyage léger (le serveur héberge d'autres applications Docker) ────────
step "Nettoyage Docker"
docker image prune -f >/dev/null
docker builder prune -f --filter until=72h >/dev/null

echo
echo "Déploiement terminé."
echo "  Site : http://127.0.0.1:${WEB_PORT}  →  $(env_get SITE_URL)"
echo "  API  : http://127.0.0.1:${API_PORT}/${API_PREFIX}/health"

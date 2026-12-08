# floriandelahaye.com

Site personnel de Florian DELAHAYE, qui remplace l'ancien WordPress. Il comprend l'accueil, le parcours en géomatique, les articles (repris de geomatick.com), les publications scientifiques, le CV (version de novembre 2026) et un formulaire de contact.

## Structure

```
apps/api          API REST NestJS 12 + Prisma 7 (PostgreSQL)
apps/web          Site Next.js 16 + Tailwind 4 + React Hook Form / Zod
packages/shared   Schémas Zod et types partagés (API et site)
apache/           Vhost Apache (reverse proxy), installé par deploy.sh --apache
deploy.sh         Script unique de déploiement
```

Le contenu est versionné dans le dépôt, qui en est la source de vérité :
- le CV et les publications sont dans [apps/api/src/seed/cv-data.ts](apps/api/src/seed/cv-data.ts) ;
- les articles sont dans [apps/api/prisma/data/articles.json](apps/api/prisma/data/articles.json).

À chaque déploiement, le seed les réécrit en base. Les articles ont pour URL canonique l'original sur geomatick.com, ce qui évite le contenu dupliqué. Les messages de contact sont enregistrés dans la table `contact_message` et envoyés par e-mail si `SMTP_HOST` est renseigné.

## Configuration : un seul `.env`

Un seul fichier `.env` à la racine sert au développement et à la production. Pour le créer, copier `.env.example`. Il contient :

| Variable | Rôle |
|---|---|
| `SITE_URL`, `CONTACT_EMAIL` | URL canonique, destinataire des messages |
| `WEB_PORT`, `API_PORT`, `API_PREFIX` | Ports locaux (3060 / 3061 par défaut) |
| `DATABASE_URL` | PostgreSQL (`?schema=site`) |
| `SMTP_*`, `MAIL_FROM` | Envoi des messages de contact (facultatif) |
| `GIT_TOKEN`, `GIT_REPO`, `GIT_BRANCH` | `git pull` de deploy.sh |

## Développement local

Prérequis : Node.js 22 ou plus récent, et Docker pour la base locale.

```bash
cp .env.example .env    # SITE_URL=http://localhost:3060
                        # DATABASE_URL="postgresql://floriandelahaye:devpass@127.0.0.1:55439/floriandelahaye?schema=site"
npm install
npm run db:up           # PostgreSQL local (docker-compose.dev.yml)
npm run db:deploy       # migrations
npm run db:seed         # CV, publications, articles
npm run dev             # site http://localhost:3060, API http://localhost:3061/api
```

Commandes utiles : `npm run typecheck`, `npm test`, `npm run lint`, `npm run build`, `npm run db:studio`.

Pour modifier le schéma : éditer `apps/api/prisma/schema.prisma`, puis lancer `npm run db:migrate` (crée la migration).

## Déploiement (serveur d'immotaptap)

L'organisation est la même qu'immotaptap : conteneurs Docker en réseau hôte qui n'écoutent que sur 127.0.0.1, Apache en façade, PostgreSQL existant du serveur.

| Service | Port | Image |
|---|---|---|
| Site Next.js | 3060 (`WEB_PORT`) | `Dockerfile.web` |
| API NestJS | 3061 (`API_PORT`) | `Dockerfile.api` |

Ports déjà pris sur le serveur : 3001-3003 (gîte), 3010/3011 (immotaptap), 5432 (PostgreSQL), 8080 (GeoServer). Avant chaque déploiement, `deploy.sh` vérifie que les ports choisis ne sont ni en écoute par un autre programme, ni réservés par le vhost Apache d'une autre application. Sinon, il s'arrête : il suffit alors de changer `WEB_PORT`/`API_PORT` dans `.env`.

### Installation initiale

```bash
# 1. Base de données (une seule fois, en postgres)
sudo -u postgres psql -c "CREATE ROLE floriandelahaye LOGIN PASSWORD 'motdepasse-solide';"
sudo -u postgres psql -c "CREATE DATABASE floriandelahaye OWNER floriandelahaye;"

# 2. Code et configuration, dans /var/www comme les autres applications du serveur
sudo mkdir -p /var/www/floriandelahaye && sudo chown "$USER": /var/www/floriandelahaye
git clone https://<GIT_TOKEN>@github.com/Geomatick/floriandelahaye.git /var/www/floriandelahaye
cd /var/www/floriandelahaye
git remote set-url origin https://github.com/Geomatick/floriandelahaye.git   # ne pas garder le jeton dans .git/config
cp .env.example .env && nano .env

# 3. Vérification des ports, puis déploiement + vhost Apache + certificat Let's Encrypt
bash deploy.sh --check
bash deploy.sh --apache
```

`--apache` sauvegarde puis désactive les anciens vhosts WordPress du domaine (dans `/root/apache-floriandelahaye-backup`) et installe `apache/floriandelahaye.conf` en y reportant les ports du `.env`. Si le certificat n'existe pas encore, il le demande à Certbot : le DNS de floriandelahaye.com et www.floriandelahaye.com doit alors pointer vers ce serveur. En cas de configuration invalide, il revient automatiquement à l'état précédent.

### Mises à jour

```bash
bash /var/www/floriandelahaye/deploy.sh
```

Le script vérifie `.env` et les ports, puis fait `git pull` (avec `GIT_TOKEN`, sans l'enregistrer). Il reconstruit ensuite les images, applique `prisma migrate deploy`, lance le seed et redémarre les conteneurs. Il termine en vérifiant que `/api/health` et le site répondent.

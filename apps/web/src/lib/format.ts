const dateFormatter = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" });

export const formatDate = (iso: string) => dateFormatter.format(new Date(iso));

# EndpointPulse Website (`endpointpulse.net`)

Eigenständige Hub-Website für digitale Prototypen und browser-native Web-Experimente auf **endpointpulse.net** (getrennt vom eigenständigen Spiel-Repository `singularity-protocol`).

## Architektur

- **Website (dieses Repo):** `https://endpointpulse.net` (und `https://www.endpointpulse.net`)
- **Singularity Protocol (separates Repo & Railway-Projekt):** `https://singularity.endpointpulse.net`

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Standardmäßig verlinkt die Website auf `https://singularity.endpointpulse.net`. Über eine `.env.local`-Datei oder Railway-Variable `VITE_SINGULARITY_URL` lässt sich das Ziel bei Bedarf überschreiben.

## Produktions-Build

```bash
npm run build
npm run preview
```

## Deployment auf Railway

Das Projekt ist vollständig für Railway vorkonfiguriert (`Dockerfile`, `nginx.conf.template`, `railway.json`):

1. Auf GitHub ein neues Repository `endpointpulse-web` unter `cypcyphurra` anlegen und diesen Ordner pushen (`main`-Branch).
2. In Railway **New Project → Deploy from GitHub repo → `cypcyphurra/endpointpulse-web`** auswählen.
3. Railway baut das Nginx-Docker-Image automatisch und prüft `/healthz`.
4. Unter **Settings → Networking → Custom Domain** die Domain `endpointpulse.net` (und optional `www.endpointpulse.net`) verbinden.

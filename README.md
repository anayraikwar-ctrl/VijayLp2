# VijayLP2 — App Download Hub

Ready-to-deploy web application and Node.js backend based on the VijayLP2 design blueprint.

## Files Included
- `index.html` — Responsive PWA frontend (Midnight Obsidian #0B0F1A, Electric Cyan #00E5FF, Neon Coral #FF2E63, Spark Gold #F5C542).
- `manifest.json` — Progressive Web App manifest for mobile installation.
- `server.js` — Express + Multer backend for app uploads, catalog listing, and download tracking.
- `package.json` — Project dependencies.

## Quick Start
```bash
npm install
npm start
```
Open `http://localhost:3000`.

## Recommended Deployment
- Deploy to **Render**, **Railway**, or a **VPS** (supports persistent file uploads).
- Point your custom domain `vijaylp2.app` (and optional subdomains `shorts.vijaylp2.app`, `studio.vijaylp2.app`, `go.vijaylp2.app`) to the deployment.

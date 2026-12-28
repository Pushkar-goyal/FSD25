# Experiment 6 — Express.js Server Serving HTML Files via `fs`

Serves separate HTML files from `pages/` using `fs.readFile()`:
- `GET /` → `pages/home.html`
- `GET /about` → `pages/about.html`
- `GET /contact` → `pages/contact.html`
- Any other route → `pages/404.html` (`404`)

## Install & Run
```bash
npm install
npm start
```
Open `http://localhost:3002`, `/about`, and `/contact`.

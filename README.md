# Kapitan Moy Building — Cultural Heritage Archive

Interactive bilingual (English / Filipino) digital monograph documenting the history, *Bahay na Bato* architecture, and shoemaking heritage of the **Kapitan Moy Building** (*Sentrong Pangkultura ng Marikina*) located at 323 J.P. Rizal Street, Barangay Sta. Elena, Marikina City.

Based on primary historical markers (NHC 1970, NMP 2018, Marikina City Ordinance No. 077 s. 2015) and historical research by **John Richard J. Federico, BSCS 4-1** (*Readings in Philippine History*).

## Local Development

```bash
npm install
npm run dev
```

## Deploying to GitHub Pages

This project is preconfigured with `base: './'` in `vite.config.ts`, so static assets and the embedded research PDF resolve cleanly under any GitHub Pages repository subpath (`https://<username>.github.io/<repo>/`).

### Option 1: GitHub Actions (Recommended)

1. Push this repository to GitHub (`main` branch).
2. In your GitHub repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Add `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ["main"]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

### Option 2: Manual `dist/` Build

```bash
npm run build
```

Upload or publish the generated `dist/` folder to your `gh-pages` branch.

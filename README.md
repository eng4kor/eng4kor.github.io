# Eng4Kor Documentation

Source repository for the Eng4Kor English learning and training website for Korean learners.

## Project structure

- `mkdocs.yml` — site configuration, theme, and navigation
- `docs/` — Markdown source files published on the website
- `docs/assets/` — images and other documentation assets
- `requirements.txt` — Python build dependencies
- `.github/workflows/deploy.yml` — automatic GitHub Pages build and deployment
- `CNAME` — custom domain configuration for `eng4kor.com`

## Local preview

Install the project dependencies:

```bash
python -m pip install -r requirements.txt
```

Start the local documentation server:

```bash
python -m mkdocs serve
```

Open the local address shown in the terminal to preview the documentation while editing.

## Build

Build the documentation locally:

```bash
python -m mkdocs build --strict
```

The generated website is written to the `site/` directory. Edit the Markdown source files in `docs/` and the site configuration in `mkdocs.yml`; do not edit generated files directly.

## Publishing

Every push to the `main` branch automatically builds the MkDocs site and deploys the generated website to GitHub Pages through GitHub Actions.

The Markdown files in this repository remain the source of truth. The published website is generated from those files during each deployment.

## Custom domain

The repository uses `eng4kor.com` as its custom domain. The `CNAME` file records this domain for GitHub Pages.

Configure the domain's DNS records to point to GitHub Pages, then verify the custom domain and HTTPS status under **Settings → Pages**.

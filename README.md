# Eng4Kor

Practical English learning resources for Korean learners.

## Local development

1. Install Python 3.11 or later.
2. Create and activate a virtual environment.
3. Install dependencies:

   ```bash
   python -m pip install -r requirements.txt
   ```

4. Start the local documentation server:

   ```bash
   python -m mkdocs serve
   ```

5. Build the site:

   ```bash
   python -m mkdocs build --strict
   ```

The generated website is written to `site/`. Edit Markdown files in `docs/` and configuration in `mkdocs.yml`; do not edit generated files directly.

## Publishing

Pushing changes to `main` automatically builds and deploys the documentation to GitHub Pages through GitHub Actions.

## Custom domain

The repository includes a `CNAME` file for `eng4kor.com`. Configure the domain's DNS records to point to GitHub Pages and verify the custom domain under **Settings → Pages**.

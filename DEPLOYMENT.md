# Website deployment

This repository is the only source for the public portfolio website. GitHub Pages must publish the `main` branch from the repository root (`/`). No build step is required.

## Release checklist

1. Export approved public PDFs from the editable sources in `socEvidence`.
2. Copy only the approved PDFs into `assets/pdfs/` and keep the public filenames stable.
3. Update the shared cache identifier on every local CSS, JavaScript and PDF URL in each HTML page. Use `YYYYMMDD-v1` on a new date, or increment the final number for another release on the same date.
4. Test the site locally, including keyboard navigation, mobile layout and every download.
5. Open a feature-branch pull request. Merge only after validation; do not publish from a working branch.

## Public files

- `index.html` is the site entry point.
- `styles.css` and `script.js` are loaded directly by `index.html`.
- `assets/pdfs/` contains recruiter-facing case studies and `Mark Lambert - SOC Analyst CV.pdf`.

Editable Word documents, raw screenshots, KQL, analyst notes and technical project sources belong in `socEvidence`, never here.

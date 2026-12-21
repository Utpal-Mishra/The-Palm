# The Palm

[Visit the portfolio](https://utpal-mishra.github.io/The-Palm/)

Professional portfolio presenting selected data science, AI, analytics, research and automation work by Utpal Mishra. The site uses static HTML, CSS and JavaScript and is served via GitHub Pages.

The application source currently resides on `master`. GitHub's default branch `main` is separate; use the application branch when contributing to the site. No branch migration is implied.

## Local development

Clone the repository, check out `master` and serve the root folder using a static HTTP server (e.g. `python3 -m http.server 8000`). Open http://localhost:8000.

## Evidence intelligence

- A client-side keyword-based profile assistant and job-description theme comparison are available; no generative AI service is active.
- [Evidence baseline](docs/EVIDENCE_BASELINE.md) describes the source inventory, approval gate and limitations.
- Run `node scripts/check-evidence-policy.cjs` for the P0 contract checks.

The public repository contains only public-facing material. Do not commit credentials, private records or raw visitor input. 

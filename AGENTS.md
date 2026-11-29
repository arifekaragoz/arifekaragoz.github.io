# Repository maintenance

- This is a static Erasmus+ project website. Edit the root HTML pages, shared `style.css` and `gallery.js`, and assets under `img/` and `docs/` directly. No build step is needed.
- Keep shared navigation and branding consistent across the root pages, including `404.html`. Use repository-relative links with exact filename casing for local pages and assets.
- Keep published toolkit PDFs in `docs/toolkit/en/` and `docs/toolkit/pt/`. Preserve stable URLs and original PDF contents. Verify the language from the document itself and update `docs/toolkit/README.md` when filenames or source mappings change. Keep the delivery ZIP out of Git.
- Keep the custom domain in `CNAME` aligned with canonical URLs, `robots.txt`, and `sitemap.xml`. Update sitemap dates for pages whose content changes.
- Preview with `python3 -m http.server 8000` from the repository root. Check affected pages at desktop and narrow mobile widths, test keyboard access and in-page links, and open affected downloads. When editing shared navigation or gallery code, also check the mobile menu and gallery controls.
- Review `git status --short` and `git diff --check` before committing. Stage only the files for each logical change, use descriptive commit messages, and verify the remote and branch before pushing.

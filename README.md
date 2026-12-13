# Abhay Raj – Resume Website (React + Vite)

    npm install
    npm run dev      # local dev
    npm run lint     # ESLint
    npm test         # Vitest smoke tests
    npm run build    # production build in dist/

All content lives in `src/config/*.json`. Edit those, no code changes needed:
profile, content, navigation, skills, experience, projects, education, awards, analytics, theme.

- **Resume button:** put your PDF in `public/` with the name set in `profile.json` → `resumeUrl`.
- **Project previews:** app projects use `screenshots` (images in `public/screenshots/`); web projects use `live` (live site preview loaded on hover/tap).
- **Visit counter:** create a site on goatcounter.com, enable "Allow adding visitor counts on your website", and set `goatcounterCode` in `analytics.json`. Optionally set `scriptIntegrity` to the published SRI hash of `count.js`. Visitors with Do Not Track / GPC aren't counted.
- **Security:** a Content-Security-Policy is added to the built `index.html` by `vite.config.js`. Live preview origins are allowed automatically from `projects.json`.

CI (`.github/workflows/deploy.yml`) lints, tests and builds every PR and push; pushes to `main` deploy to GitHub Pages.

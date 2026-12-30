# 2KTech Vite + React sample

This React demo lives in `web/` alongside the existing Rust sample.

## Local development

```bash
cd web
npm install
npm run dev
```

Open the local URL printed by Vite. Build with `npm run build` and preview with `npm run preview`.

## CI

`.github/workflows/react-ci.yml` runs on changes to `web/`, relevant pull requests, and manual dispatch. It installs dependencies and builds the app on Node.js 22. This is a build check, not a deployment workflow.

# 2KTech Vite + React sample

This React demo lives in `web/` alongside the existing Rust sample.

## Local development

```bash
cd web
npm install
npm run dev
```

Build with `npm run build` and preview with `npm run preview`.

## GitHub Pages

Repository Settings > Pages > Build and deployment > Source must be set to **GitHub Actions**.

`.github/workflows/react-ci.yml` builds on `main` pushes affecting `web/` or the workflow, then deploys `web/dist` to GitHub Pages. Pull requests run the build only. Manual runs are available via workflow_dispatch.

The Vite base path is `/rust-connector-test/`. Expected site URL after a successful deployment: https://<scrubbed-url-domain>/rust-connector-test/

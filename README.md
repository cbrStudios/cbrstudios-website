# CBR Studios website

Apple-inspired marketing website for CBR Studios, built with React and Vite and deployed to GitHub Pages at `cbrstudios.dev`.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Pushes to `main` deploy through `.github/workflows/deploy.yml`. In the repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**.

Cloudflare DNS and email setup instructions are in [EMAIL_SETUP.md](./EMAIL_SETUP.md).

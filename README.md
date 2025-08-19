# Light & Fan Switch Game

Two switches control a light and a fan. Default screen is dark; elements stay visible. Turning the light on brightens the scene; turning the fan on makes it spin.

## Local development

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`.

## Deploying to GitHub Pages

This repo includes a GitHub Actions workflow that deploys the repository root to GitHub Pages on pushes to the `main` branch.

Steps:

1. Create a GitHub repository and push this project to a `main` branch.
2. Ensure Actions are enabled in the repository settings.
3. In Settings → Pages, set Source to "GitHub Actions". The workflow will publish the site.

The site will be available at:

```
https://<your-username>.github.io/<your-repo-name>/
```


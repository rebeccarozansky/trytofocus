# Try to Focus

A tactile browser-based manual-focus exercise styled as the back of a 35 mm film camera.

## Experience

- Scroll over the viewfinder or drag the vertical focus rail until the photograph appears sharp.
- Check the frame to receive a score out of 10.
- Work through a six-frame roll randomly selected from the 180-image catalog, then review the average and contact-sheet scores.
- Use the arrow keys for fine focus adjustments; press Enter to check focus.

The image roll uses featured pictures from Wikimedia Commons and avoids the previous roll when selecting the next six. The current image links directly to its Commons creator and license page below the viewfinder.

## Wikimedia image catalog

The project includes 180 featured-image links in `public/data/wikimedia-images.json`. Each record contains a stable 1600-pixel image URL and its Wikimedia Commons source page, where creator and license details are available.

Refresh the catalog from the Commons featured-picture category with:

```sh
npm run images:update
```

## Development

```sh
npm install
npm run dev
```

Create a production build with:

```sh
npm run build
```

## Deployment

In the repository's **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions** once. This prevents the legacy branch publisher from serving the unbuilt Vite source.

After that, pushes to `main` are built and deployed by the workflow in `.github/workflows/deploy-pages.yml`. The Vite build uses relative asset paths so the site works from the `/trytofocus/` project URL.
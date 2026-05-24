# Saurav Kumar Premium Portfolio

Static GitHub Pages-ready portfolio redesign.

## Files

- `index.html` - page structure, SEO, sections, and CDN script links.
- `styles.css` - full visual system, responsive layout, motion states, and dark premium UI.
- `script.js` - project rendering, fullscreen previews, Lenis/GSAP motion, custom cursor, menu, contact mailto, and canvas background.
- `assets/images/` - imported portfolio visuals from the current design portfolio.
- `assets/icons/` - imported social icons.
- `assets/asset-map.json` - source asset reference map.

## Run Locally

Open `index.html` directly in a browser, or run a local static server:

```bash
python3 -m http.server 8080
```

Then visit:

```text
http://localhost:8080
```

## Publish On GitHub Pages

1. Create a new GitHub repository.
2. Upload the contents of this `saurav-premium-portfolio` folder to the repository root.
3. Go to repository `Settings` > `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select the `main` branch and `/ (root)` folder.
6. Save. GitHub will publish the site at the Pages URL.

The site uses local assets for portfolio images and external CDNs for fonts, GSAP, ScrollTrigger, and Lenis.

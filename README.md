# Aditya’s 2027 Planner

A phone-sized, light-mode planner built with HTML, CSS and JavaScript. No build step or API keys are required.

## GitHub Pages

1. Review the name and built-in goals in app.js before sharing. Anyone with access to the site can see them.
2. Upload this folder’s contents to the root of your repository on main. Keep index.html at the top level.
3. In Settings → Pages, choose Deploy from a branch, main and / (root). Save and open the published URL.
4. Open the site online first. On a supported phone, use the browser’s Add to Home Screen or Install option.

## Data and updates

Progress is saved in this browser. To move your data, export JSON from Settings on the old site and import it on the new site. Import replaces existing progress. Keep your JSON private. GitHub Pages projects on the same hostname share a browser origin, so only host trusted projects there.

For local testing run python3 -m http.server 8000 and visit http://localhost:8000/. Offline caching runs on HTTPS. Increment the cacheName version in sw.js after changing app files. Both font licenses are included.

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

## Cloud backups

In the Firebase console for `planner-27`:

1. In Authentication, enable the Google sign-in provider and set a support email.
2. In Authentication → Settings → Authorized domains, add `adij-design.github.io`.
3. Create the default Cloud Firestore database in production mode, then publish the rules in `firestore.rules` from the Rules tab. If the project already has Firestore rules, add the `plannerBackups` match to the existing rules.

Open the deployed planner and choose Settings → Firebase sync. Sign in with the same Google account on each device. The planner saves changes locally first and syncs them automatically when Firebase is available. If both copies changed, Settings lets you choose which copy to keep. JSON export stays available for independent backups.

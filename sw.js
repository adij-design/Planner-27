const scope = self.registration.scope;
const prefix = "planner-2027:" + scope + ":";
const cacheName = prefix + "18";
const files = [
  "./",
  "./index.html",
  "./style.css?v=15",
  "./app.js?v=18",
  "./spreadsheet-export.js",
  "./vendor/xlsx-0.20.3.min.js",
  "./firebase-backup.js?v=17",
  "./dm-sans.woff2",
  "./fraunces.woff2",
  "./manifest.json",
  "./icon.png",
  "./icon512.png",
];
self.addEventListener("install", (event) =>
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        cache.addAll(files.map((file) => new Request(new URL(file, scope), {
          cache: "reload",
        }))),
      )
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(prefix) && key !== cacheName)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(scope)) return;
  event.respondWith(
    fetch(req).catch(async () => {
      const cache = await caches.open(cacheName);
      return (
        (await cache.match(req, { ignoreSearch: true })) ||
        (req.mode === "navigate"
          ? await cache.match("./index.html")
          : Response.error())
      );
    }),
  );
});

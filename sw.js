const scope = self.registration.scope;
const prefix = "planner-2027:" + scope + ":";
const cacheName = prefix + "22";
const files = [
  "./",
  "./index.html",
  "./style.css?v=22",
  "./green-grain.png",
  "./app.js?v=20",
  "./document-export.js?v=21",
  "./vendor/docx-9.5.1.js",
  "./firebase-backup.js?v=17",
  "./dm-sans.woff2",
  "./fraunces.woff2",
  "./manifest.json?v=22",
  "./icon.png?v=22",
  "./icon512.png?v=22",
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

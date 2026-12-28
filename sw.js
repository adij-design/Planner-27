const scope = self.registration.scope;
const prefix = "planner-2027:" + scope + ":";
const cacheName = prefix + "28";
const files = [
  "./",
  "./index.html",
  "./style.css?v=27",
  "./green-grain.png",
  "./app.js?v=28",
  "./receipt-import.js?v=28",
  "./vendor/tesseract-6.0.1.js",
  "./document-export.js?v=21",
  "./vendor/docx-9.5.1.js",
  "./firebase-backup.js?v=17",
  "./dm-sans.woff2",
  "./fraunces.woff2",
  "./manifest.json?v=28",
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
const receiptCache = "planner-receipts:" + scope;
const shareAction = new URL("./share-receipt", scope).href;

async function receiveReceipt(request) {
  const home = new URL("./", scope);
  try {
    const file = (await request.formData()).get("receipt");
    if (!(file instanceof File) || !["image/png", "image/jpeg", "image/webp"].includes(file.type)
      || !file.size || file.size > 12 * 1024 * 1024) throw Error("Unsupported receipt");

    const cache = await caches.open(receiptCache);
    const now = Date.now();
    for (const key of await cache.keys()) {
      const savedAt = Number(new URL(key.url).searchParams.get("received"));
      if (now - savedAt > 60 * 60 * 1000) await cache.delete(key);
    }
    const receipt = new URL("./shared-receipt", scope);
    receipt.searchParams.set("id", crypto.randomUUID());
    receipt.searchParams.set("received", now);
    await cache.put(receipt.href, new Response(file, { headers: { "Content-Type": file.type } }));
    home.searchParams.set("receipt", receipt.searchParams.toString());
  } catch {
    home.searchParams.set("receipt-error", "1");
  }
  return Response.redirect(home.href, 303);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method === "POST" && req.url === shareAction) {
    event.respondWith(receiveReceipt(req));
    return;
  }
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

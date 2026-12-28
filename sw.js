const scope = self.registration.scope;
const prefix = "planner-2027:" + scope + ":";
const cacheName = prefix + "41";
const files = [
  "./",
  "./index.html",
  "./style.css?v=40",
  "./planner-splash.png?v=37",
  "./green-grain.png",
  "./app.js?v=40",
  "./receipt-import.js?v=37",
  "./vendor/tesseract-6.0.1.js",
  "./document-export.js?v=21",
  "./vendor/docx-9.5.1.js",
  "./firebase-backup.js?v=17",
  "./dm-sans.woff2",
  "./fraunces.woff2",
  "./manifest.json?v=31",
  "./icon.png?v=24",
  "./icon512.png?v=24",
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
    const form = await request.formData();
    const file = form.get("receipt");
    const text = [form.get("title"), form.get("text")].filter((value) => typeof value === "string" && value.trim()).join("\n");
    let payload;
    let type;
    if (file instanceof File && file.size) {
      if (file.size > 12 * 1024 * 1024 || form.getAll("receipt").length > 1) throw Error("Unsupported receipt");
      type = file.type;
      if (!type || type === "application/octet-stream") {
        const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
        const signature = String.fromCharCode(...bytes);
        if (signature.startsWith("%PDF-")) type = "application/pdf";
        else if (signature.startsWith("\x89PNG")) type = "image/png";
        else if (bytes[0] === 255 && bytes[1] === 216) type = "image/jpeg";
        else if (signature.startsWith("RIFF") && signature.slice(8, 12) === "WEBP") type = "image/webp";
        else if (file.name.toLowerCase().endsWith(".txt")) type = "text/plain";
      }
      if (!["image/png", "image/jpeg", "image/webp", "application/pdf", "text/plain"].includes(type)) {
        throw Error("Unsupported receipt");
      }
      payload = file;
    } else if (text && text.length <= 16000 && !/^https?:\/\/\S+$/i.test(text.trim())) {
      payload = text;
      type = "text/plain";
    } else {
      throw Error("No receipt content");
    }

    const cache = await caches.open(receiptCache);
    const now = Date.now();
    for (const key of await cache.keys()) {
      const savedAt = Number(new URL(key.url).searchParams.get("received"));
      if (now - savedAt > 60 * 60 * 1000) await cache.delete(key);
    }
    const receipt = new URL("./shared-receipt", scope);
    receipt.searchParams.set("id", crypto.randomUUID());
    receipt.searchParams.set("received", now);
    await cache.put(receipt.href, new Response(payload, { headers: { "Content-Type": type } }));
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

const receiptInput = document.querySelector("#receipt-file");
const receiptDialog = document.querySelector("#receipt-dialog");
const receiptForm = document.querySelector("#receipt-form");
const receiptPreview = document.querySelector("#receipt-preview");
const receiptStatus = document.querySelector("#receipt-status");
const receiptTextPreview = document.querySelector("#receipt-text-preview");
let receiptImageUrl;
let ocrLibrary;
let receiptIdentity;
let receiptNotice = "";

function receiptFields(text) {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const directions = [];
  const partyAmounts = [];
  const counterparties = new Set();
  const directionLabel = /^\s*(paid\s+to|sent\s+to|transferred\s+to|received\s+from)\b\s*[:–-]?\s*(.*)$/i;
  lines.forEach((line, index) => {
    const match = line.match(directionLabel);
    if (!match) return;
    directions.push(/^received/i.test(match[1]) ? "income" : "expense");
    const partyLine = match[2] || lines[index + 1] || "";
    const partyAmount = partyLine.match(/\s+(?:₹|INR\s*|Rs\.?\s*|[¥£])?\s*([0-9][0-9,]*(?:\.\d{2})?)\s*$/i)?.[1];
    if (partyAmount) partyAmounts.push(partyAmount);
    const name = partyLine
      .replace(/\s+(?:₹|INR\s*|Rs\.?\s*|[¥£])\s*[\d,.]+.*$/i, "")
      .replace(/\s+\d[\d,.]*$/, "")
      .replace(/^[^\p{L}]+/u, "")
      .trim();
    if (/^[\p{L}][\p{L} .’'&-]{1,79}$/u.test(name) &&
      !/^(transfer details|bank account|unknown|self|transaction|success|upi id|credited|debited)\b/i.test(name)) {
      counterparties.add(name);
    }
  });
  const types = new Set(directions);
  const type = types.size === 1 ? directions[0] : "";
  const label = counterparties.size === 1 ? [...counterparties][0] : "";
  const successful = /\b(?:transaction|payment|transfer)\s+(?:is\s+)?(?:successful|completed|complete)\b/i.test(text)
    && !/\b(?:transaction|payment|transfer)\s+(?:failed|pending|declined|reversed|unsuccessful)\b/i.test(text);
  const reference = text.match(/\b(?:PhonePe\s+Transaction\s+ID|UPI\s+Transaction\s+ID)\s*[:#-]?\s*([A-Z0-9]{12,40})\b/i)?.[1];
  const utr = text.match(/\bUTR\s*[:#-]?\s*([0-9]{12})\b/i)?.[1];
  const price = /(?:₹\s*|\b(?:INR|Rs\.?)\s*)?([0-9][0-9,]*(?:\.\d{2})?)(?![\d.,])/i;
  const currency = /(?:₹\s*|\b(?:INR|Rs\.?)\s*)([0-9][0-9,]*(?:\.\d{2})?)(?![\d.,])/gi;
  const labelled = lines.flatMap((line, index) => {
    const label = /\b(?:total\s+(?:amount\s+)?paid|amount\s+paid|paid\s+amount|payment\s+amount|amount|total|paid)\b\s*[:=-]?\s*/i.exec(line);
    if (!label) return [];
    const inline = line.slice(label.index + label[0].length).trim();
    const value = (inline || lines[index + 1] || "").trim().match(new RegExp("^" + price.source, "i"));
    return value ? [value[1]] : [];
  });
  const matches = [...text.matchAll(currency)].map((match) => match[1]);
  // OCR sometimes reads the PhonePe rupee glyph as a yen or pound sign.
  if (/\bPhonePe\b|\bUTR\b/i.test(text) && !matches.length) {
    matches.push(...[...text.matchAll(/[¥£]\s*([0-9][0-9,]*(?:\.\d{2})?)(?![\d.,])/g)].map((match) => match[1]));
  }
  if (!matches.length && /\bPhonePe\b|\bUTR\b/i.test(text)) {
    const debit = lines.find((line) => /^debited from$/i.test(line));
    const masked = debit ? lines[lines.indexOf(debit) + 1]?.match(/[X*]{3,}\d{2,6}\s+[₹¥£R]?\s*([\d,.]+)\s*$/i)?.[1] : "";
    if (masked && partyAmounts.some((value) => Number(value.replaceAll(",", "")) === Number(masked.replaceAll(",", "")))) matches.push(masked);
  }
  const candidates = labelled.length ? labelled : matches;
  const amounts = [...new Set(candidates.map((amount) => Number(amount.replaceAll(",", ""))))]
    .filter((amount) => amount > 0 && amount <= 100000000);

  const months = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");
  function isoDate(year, month, day) {
    const value = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
    return value.getUTCFullYear() === Number(year) && value.getUTCMonth() + 1 === Number(month)
      && value.getUTCDate() === Number(day) ? value.toISOString().slice(0, 10) : "";
  }
  const dates = new Set();
  for (const [, year, month, day] of text.matchAll(/\b(20\d{2})[-/](\d{1,2})[-/](\d{1,2})\b/g)) dates.add(isoDate(year, month, day));
  for (const [, day, month, year] of text.matchAll(/\b(\d{1,2})[-/.](\d{1,2})[-/.](20\d{2})\b/g)) dates.add(isoDate(year, month, day));
  for (const [, day, month, year] of text.matchAll(/\b(\d{1,2})\s+([A-Za-z]{3,9})[ ,]+(20\d{2})\b/g)) {
    dates.add(isoDate(year, months.indexOf(month.slice(0, 3).toLowerCase()) + 1, day));
  }
  dates.delete("");
  return {
    amount: amounts.length === 1 ? amounts[0] : "",
    date: dates.size === 1 ? [...dates][0] : "",
    label, type, successful,
    reference: utr ? "utr:" + utr : reference ? "transaction:" + reference.toUpperCase() : "",
  };
}

function loadReceiptOcr() {
  if (!ocrLibrary) {
    ocrLibrary = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "./vendor/tesseract-6.0.1.js";
      script.onload = () => resolve(window.Tesseract);
      script.onerror = () => {
        ocrLibrary = undefined;
        script.remove();
        reject(new Error("Could not start receipt recognition"));
      };
      document.head.append(script);
    });
  }
  return ocrLibrary;
}

async function receiptHash(data) {
  if (!globalThis.crypto?.subtle) return "";
  const bytes = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(bytes)].map((value) => value.toString(16).padStart(2, "0")).join("");
}

function saveReceiptEntry(fields) {
  const duplicate = state.entries.some((entry) =>
    (receiptIdentity?.image && entry.receiptImageHash === receiptIdentity.image) ||
    (receiptIdentity?.reference && entry.receiptReferenceHash === receiptIdentity.reference));
  if (duplicate) return "duplicate";

  const entry = {
    label: fields.label.trim(), amount: Number(fields.amount), date: fields.date,
    type: fields.type, id: uid(),
    ...(receiptIdentity?.image ? { receiptImageHash: receiptIdentity.image } : {}),
    ...(receiptIdentity?.reference ? { receiptReferenceHash: receiptIdentity.reference } : {}),
  };
  if (!entry.label || !Number.isFinite(entry.amount) || entry.amount <= 0 ||
    entry.amount > 100000000 || !entry.date || !["expense", "income"].includes(entry.type)) return "invalid";
  state.entries.push(entry);
  if (!save()) {
    state.entries.pop();
    return "storage";
  }
  return "saved";
}

function finishReceipt(result, fields) {
  if (result === "saved") {
    receiptNotice = (fields.type === "income" ? "Income" : "Expense") + " saved: " +
      money(Number(fields.amount)) + " · " + fields.label.trim() + " · " + fields.date;
  } else if (result === "duplicate") {
    receiptNotice = "This receipt is already recorded.";
  } else {
    receiptStatus.textContent = "Check the name, type, amount and date before saving.";
    return;
  }
  receiptDialog.close();
  go("finance");
}

async function receiptForRecognition(file) {
  const image = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    const scale = Math.min(2, 1400 / image.width, 2200 / image.height);
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let dark = 0;
    for (let i = 0; i < pixels.data.length; i += 4) {
      const grey = .2126 * pixels.data[i] + .7152 * pixels.data[i + 1] + .0722 * pixels.data[i + 2];
      if (grey < 112) dark++;
      pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = grey;
    }
    if (dark > pixels.data.length / 8) {
      for (let i = 0; i < pixels.data.length; i += 4) {
        const grey = 255 - pixels.data[i];
        pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = grey;
      }
    }
    ctx.putImageData(pixels, 0, 0);
    return canvas;
  } finally {
    image.close();
  }
}

async function recognizeReceipt(worker, file) {
  const canvas = await receiptForRecognition(file);
  const result = await worker.recognize(canvas, {}, { blocks: true });
  let text = result.data.text;
  const lines = (result.data.blocks || []).flatMap((block) =>
    block.paragraphs.flatMap((paragraph) => paragraph.lines));
  const isPhonePe = /\bPhonePe Transaction ID\b|\bUTR\b/i.test(text);
  if (!isPhonePe) return text;

  const initial = receiptFields(text);
  if (!initial.date || !initial.successful) {
    // The green header can be skipped by OCR when scanning the full dark receipt.
    const crop = document.createElement("canvas");
    crop.width = Math.round(canvas.width * .83);
    crop.height = Math.round(canvas.height * .07);
    const context = crop.getContext("2d", { willReadFrequently: true });
    context.drawImage(canvas, Math.round(canvas.width * .17), Math.round(canvas.height * .047),
      crop.width, crop.height, 0, 0, crop.width, crop.height);
    const pixels = context.getImageData(0, 0, crop.width, crop.height);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const value = pixels.data[i] >= 140 ? 255 : 0;
      pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = value;
    }
    context.putImageData(pixels, 0, 0);
    const header = await worker.recognize(crop);
    text = header.data.text + "\n" + text;
  }

  const marker = lines.find((line) => /^(paid to|received from)\s*$/i.test(line.text.trim()));
  const party = marker && lines.find((line) => line.bbox.y0 >= marker.bbox.y1 &&
    line.bbox.y0 - marker.bbox.y1 < canvas.width * .18 && !line.text.includes("@"));
  if (party && party.bbox.x0 < canvas.width * .16 && party.bbox.x1 > canvas.width * .5) {
    // Exclude the decorative avatar, which occasionally reads as initials.
    const left = Math.round(canvas.width * .17);
    const top = Math.max(0, party.bbox.y0 - 4);
    const clean = await worker.recognize(canvas, { rectangle: {
      left, top, width: canvas.width - left - 2,
      height: Math.min(canvas.height - top, party.bbox.y1 - top + 4),
    } });
    if (clean.data.text.trim()) text = text.replace(party.text.trim(), clean.data.text.trim());
  }
  return text;
}

function completeReceiptFields(fields) {
  return Boolean(fields.successful && fields.type && fields.label && fields.amount && fields.date);
}

async function readPdfReceipt(file, getWorker) {
  const pdfjs = await import("./vendor/receipt-pdf/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("./vendor/receipt-pdf/pdf.worker.mjs", location.href).href;
  const task = pdfjs.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false, useSystemFonts: true });
  try {
    const pdf = await task.promise;
    const pages = [];
    for (let number = 1; number <= Math.min(pdf.numPages, 3); number++) {
      const page = await pdf.getPage(number);
      const content = await page.getTextContent();
      const source = content.items.map((item) =>
        "str" in item ? item.str + (item.hasEOL ? "\n" : " ") : "").join("");
      pages.push({ page, source });
    }
    const combined = pages.map(({ source }) => source).join("\n");
    if (completeReceiptFields(receiptFields(combined)) || pdf.numPages > 3) {
      return { text: combined, allowAuto: pdf.numPages <= 3 };
    }

    let worker;
    const text = [];
    for (const { page, source } of pages) {
      if (completeReceiptFields(receiptFields(source))) {
        text.push(source);
        continue;
      }
      worker ||= await getWorker();
      const base = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: Math.min(2.6, 1700 / Math.max(base.width, base.height)) });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      await page.render({ canvas, viewport }).promise;
      const { data } = await worker.recognize(canvas);
      text.push(data.text.trim() ? data.text : source);
    }
    return { text: text.join("\n"), allowAuto: true };
  } finally {
    await task.destroy();
  }
}

async function reviewReceipt(file, shared = false) {
  const imageFile = ["image/png", "image/jpeg", "image/webp"].includes(file.type);
  if ((!imageFile && !["application/pdf", "text/plain"].includes(file.type))
    || !file.size || file.size > 12 * 1024 * 1024) {
    alert("Share a PDF, text receipt, or an image under 12 MB.");
    return;
  }

  if (receiptImageUrl) URL.revokeObjectURL(receiptImageUrl);
  const imageUrl = URL.createObjectURL(file);
  receiptImageUrl = imageUrl;
  receiptPreview.hidden = !imageFile;
  if (imageFile) receiptPreview.src = imageUrl;
  else receiptPreview.removeAttribute("src");
  receiptTextPreview.hidden = true;
  receiptTextPreview.textContent = "";
  receiptIdentity = undefined;
  receiptForm.reset();
  for (const field of receiptForm.elements) delete field.dataset.receiptEdited;
  receiptStatus.textContent = "Reading the receipt on this device…";
  if (!receiptDialog.open) receiptDialog.showModal();
  let worker;
  let timedOut = false;
  const fallback = setTimeout(() => {
    timedOut = true;
    if (receiptImageUrl === imageUrl) receiptStatus.textContent = "Reading is taking too long. Enter the receipt details manually.";
    worker?.terminate().catch(() => {});
  }, 25000);

  async function getWorker() {
    const ocr = await loadReceiptOcr();
    if (timedOut || receiptImageUrl !== imageUrl) throw Error("Receipt closed");
    const assets = new URL("./vendor/receipt-ocr/", location.href);
    worker = await ocr.createWorker("eng", 1, {
      workerPath: new URL("worker.min.js", assets).href,
      corePath: new URL("tesseract-core-lstm.wasm.js", assets).href,
      langPath: assets.href,
      workerBlobURL: false,
      errorHandler: () => {
        if (receiptImageUrl === imageUrl) receiptStatus.textContent = "Could not read the receipt. Enter the details manually.";
      },
    });
    if (timedOut || receiptImageUrl !== imageUrl) throw Error("Receipt closed");
    return worker;
  }

  try {
    const image = await receiptHash(await file.arrayBuffer());
    let text;
    let allowAuto = true;
    if (imageFile) text = await recognizeReceipt(await getWorker(), file);
    else if (file.type === "text/plain") text = (await file.text()).slice(0, 16000);
    else ({ text, allowAuto } = await readPdfReceipt(file, getWorker));
    if (timedOut || receiptImageUrl !== imageUrl) return;
    if (!imageFile && text.trim()) {
      receiptTextPreview.textContent = text.trim().slice(0, 4000);
      receiptTextPreview.hidden = false;
    }
    const result = receiptFields(text);
    const reference = result.reference
      ? await receiptHash(new TextEncoder().encode(result.reference)) : "";
    if (timedOut || receiptImageUrl !== imageUrl) return;
    receiptIdentity = { image, reference };
    const edited = [...receiptForm.elements].some((field) => field.dataset.receiptEdited === "true");
    if (shared && allowAuto && !edited && image && completeReceiptFields(result)) {
      finishReceipt(saveReceiptEntry(result), result);
      return;
    }
    // Keep anything the user entered while recognition was running.
    for (const field of ["label", "type", "amount", "date"]) {
      if (receiptForm.elements[field].dataset.receiptEdited !== "true" && result[field]) {
        receiptForm.elements[field].value = result[field];
      }
    }
    receiptStatus.textContent = result.amount && result.date
      ? "Check the amount and date before saving."
      : "Some details were unclear. Enter or correct the amount and date before saving.";
  } catch {
    if (receiptImageUrl === imageUrl) receiptStatus.textContent = "Could not read the receipt. Enter the details manually.";
  } finally {
    clearTimeout(fallback);
    if (worker) await worker.terminate().catch(() => {});
  }
}

receiptInput.addEventListener("change", () => {
  const file = receiptInput.files[0];
  receiptInput.value = "";
  if (file) reviewReceipt(file);
});
document.querySelector("#receipt-close").addEventListener("click", () => receiptDialog.close());
receiptDialog.addEventListener("close", () => {
  if (receiptImageUrl) URL.revokeObjectURL(receiptImageUrl);
  receiptImageUrl = undefined;
  receiptPreview.removeAttribute("src");
  receiptPreview.hidden = true;
  receiptTextPreview.textContent = "";
  receiptTextPreview.hidden = true;
});
receiptForm.addEventListener("input", (event) => {
  event.target.dataset.receiptEdited = "true";
});
receiptForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = Object.fromEntries(new FormData(receiptForm));
  finishReceipt(saveReceiptEntry(fields), fields);
});

async function openSharedReceipt() {
  const url = new URL(location.href);
  const ticket = url.searchParams.get("receipt");
  if (!ticket && !url.searchParams.has("receipt-error")) return;
  url.searchParams.delete("receipt");
  url.searchParams.delete("receipt-error");
  history.replaceState(null, "", url);
  go("finance");
  try {
    if (!ticket || !navigator.serviceWorker) throw Error("No receipt");
    const registration = await navigator.serviceWorker.ready;
    const cache = await caches.open("planner-receipts:" + registration.scope);
    const key = new URL("./shared-receipt", registration.scope);
    key.search = ticket;
    const response = await cache.match(key.href);
    if (!response) throw Error("Receipt not found");
    const blob = await response.blob();
    await cache.delete(key.href);
    await reviewReceipt(blob, true);
  } catch {
    alert("No readable receipt was shared. Share the receipt file or text from the payment app, or use Import receipt file.");
  }
}
openSharedReceipt();

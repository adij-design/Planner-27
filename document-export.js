let documentWriter;

function loadDocumentWriter() {
  if (!documentWriter) {
    documentWriter = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "./vendor/docx-9.5.1.js";
      script.onload = () => resolve(window.docx);
      script.onerror = () => {
        documentWriter = undefined;
        script.remove();
        reject(new Error("Could not load the document exporter."));
      };
      document.head.append(script);
    });
  }
  return documentWriter;
}

function habitExportRows() {
  const records = Object.entries(state.habit).sort(([a], [b]) => a.localeCompare(b));
  return Object.entries(HABITS).flatMap(([frequency, habits]) => {
    const periods = records.filter(([key]) => key.startsWith(frequency + ":"));
    const label = frequency[0].toUpperCase() + frequency.slice(1);
    if (!periods.length) {
      return habits.map(([name, target]) => [label, "", name, target, null, "Not tracked"]);
    }
    return periods.flatMap(([key, counts]) => habits.map(([name, target], index) => {
      const count = Number(counts?.[index] ?? 0);
      return [label, key.split(":")[1], name, target, count, count >= target ? "Complete" : "Incomplete"];
    }));
  });
}

function makePlannerDocument(docx) {
  const { Document, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
    WidthType, TableLayoutType, AlignmentType, BorderStyle } = docx;
  const foreground = "000000";
  const muted = "000000";
  const children = [];
  const heading = (text, level = HeadingLevel.HEADING_1) =>
    new Paragraph({ text, heading: level });
  const line = (text) => new Paragraph({ text: String(text ?? "") });
  const bullet = (text) => new Paragraph({ text, bullet: { level: 0 } });
  const metric = (label, value) => new Paragraph({
    children: [new TextRun({ text: label + "  ", bold: true }), new TextRun(String(value))],
  });
  const score = (value) => value === "" || value == null ? "Not recorded" : value + "/10";
  const amount = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function transactionTable() {
    const widths = [1510, 1380, 4280, 1890];
    const totalWidth = widths.reduce((sum, width) => sum + width, 0);
    const border = { style: BorderStyle.SINGLE, size: 4, color: "B8B8B8" };
    const rows = [
      ["Date", "Type", "Description", "Amount (INR)"],
      ...state.entries.map(({ date, type, label, amount: value }) =>
        [date, type === "income" ? "Income" : "Expense", label, amount.format(value)]),
    ];
    return new Table({
      width: { size: totalWidth, type: WidthType.DXA },
      columnWidths: widths,
      layout: TableLayoutType.FIXED,
      borders: { top: border, bottom: border, left: border, right: border, insideHorizontal: border, insideVertical: border },
      margins: { top: 85, bottom: 85, left: 125, right: 125 },
      rows: rows.map((row, index) => new TableRow({
        tableHeader: index === 0,
        cantSplit: true,
        children: row.map((value, column) => new TableCell({
          width: { size: widths[column], type: WidthType.DXA },
          shading: { fill: "FFFFFF" },
          children: [new Paragraph({
            alignment: column === 3 ? AlignmentType.RIGHT : AlignmentType.LEFT,
            spacing: { after: 0 },
            children: [new TextRun({ text: String(value ?? ""), bold: index === 0 })],
          })],
        })),
      })),
    });
  }

  const [completed, total] = stats();
  children.push(heading("2027 Planner", HeadingLevel.TITLE),
    line(completed + " of " + total + " goals complete."));

  MONTHS.forEach((name, index) => {
    const review = state.reviews[index] || {};
    children.push(heading(name));
    tasks(index).forEach(({ id, label, cat }) => children.push(new Paragraph({
      indent: { left: 320, hanging: 320 },
      children: [
        new TextRun({ text: state.done[id] ? "☑  " : "☐  ", font: "DejaVu Sans" }),
        new TextRun(label), new TextRun({ text: " · " + cat, color: muted }),
      ],
    })));
    if (review.score !== "" && review.score != null) children.push(metric("Monthly score", score(review.score)));
    for (const [key, label] of [["win", "Biggest achievement"], ["challenge", "Challenges or lessons"], ["next", "Next month’s priorities"]]) {
      if (review[key]) children.push(metric(label, review[key]));
    }
  });

  children.push(heading("Annual goals"), ...ANNUAL.map(bullet), heading("Habits"));
  let previousPeriod;
  for (const [frequency, period, name, target, count, status] of habitExportRows()) {
    const label = period ? frequency + " habits, " + period : frequency + " habits";
    if (label !== previousPeriod) children.push(heading(label, HeadingLevel.HEADING_2));
    previousPeriod = label;
    children.push(bullet(count === null
      ? name + " (target " + target + ", not tracked)"
      : name + " (" + count + "/" + target + ", " + status.toLowerCase() + ")"));
  }

  children.push(heading("Learning log"));
  if (!state.learning.length) children.push(line("No learning entries recorded."));
  for (const entry of state.learning) {
    children.push(heading(entry.topic, HeadingLevel.HEADING_2),
      line([entry.date, entry.category, entry.minutes + " minutes"].filter(Boolean).join(" / ")));
    if (entry.notes) children.push(line(entry.notes));
  }
  if (state.motivation) children.push(heading("Motivation"), line(state.motivation));

  children.push(heading("Income and expenses"));
  if (state.entries.length) children.push(transactionTable());
  else children.push(line("No transactions recorded."), transactionTable());

  return new Document({
    title: "2027 Planner",
    background: { color: "FFFFFF" },
    styles: { default: {
      document: { run: { font: "Inter", size: 22, color: foreground }, paragraph: { spacing: { after: 90, line: 265 } } },
      title: { run: { font: "Inter", size: 60, bold: true, color: foreground }, paragraph: { spacing: { after: 140 }, keepNext: true } },
      heading1: { run: { font: "Inter", size: 36, bold: true, color: foreground }, paragraph: { spacing: { before: 250, after: 100 }, keepNext: true } },
      heading2: { run: { font: "Inter", size: 27, bold: true, color: foreground }, paragraph: { spacing: { before: 150, after: 75 }, keepNext: true } },
    } },
    sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1440, left: 1590, right: 1590 } } }, children }],
  });
}

async function exportPlannerDocument(button) {
  button.disabled = true;
  const status = document.querySelector("#document-export-status");
  status.textContent = "Preparing your document…";
  try {
    const docx = await loadDocumentWriter();
    const blob = await docx.Packer.toBlob(makePlannerDocument(docx));
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "2027-planner.docx";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    status.textContent = "Document downloaded.";
  } catch {
    status.textContent = "Could not export the document. Try again.";
  } finally {
    button.disabled = false;
  }
}

function plannerPreviewHtml() {
  const [completed, total] = stats();
  const list = (items) => "<ul>" + items.map((item) => "<li>" + esc(item) + "</li>").join("") + "</ul>";
  const months = MONTHS.map((monthName, index) => {
    const review = state.reviews[index] || {};
    const details = [
      ["Monthly score", review.score === "" || review.score == null ? "" : review.score + "/10"],
      ["Biggest achievement", review.win], ["Challenges or lessons", review.challenge],
      ["Next month’s priorities", review.next],
    ];
    return `<section><h2>${esc(monthName)}</h2><ul class="goals">${tasks(index).map(({ id, label, cat }) => {
      const checked = Boolean(state.done[id]);
      return `<li><span class="check${checked ? " checked" : ""}" role="img" aria-label="${checked ? "Complete" : "Incomplete"}">${checked ? "✓" : ""}</span><span>${esc(label)} · ${esc(cat)}</span></li>`;
    }).join("")}</ul>${details.filter(([, value]) => value).map(([label, value]) =>
      `<p><strong>${esc(label)}:</strong> ${esc(value)}</p>`).join("")}</section>`;
  }).join("");
  const habits = habitExportRows().map(([frequency, period, name, target, count, status]) =>
    [frequency, period, name, count === null ? "Target " + target : count + "/" + target, status].filter(Boolean).join(" · "));
  const learning = state.learning.map(({ date, topic, minutes, category, notes }) =>
    [date, topic, category, minutes + " minutes", notes].filter(Boolean).join(" · "));
  const money = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const transactions = state.entries.map(({ date, type, label, amount }) =>
    "<tr>" + [date, type === "income" ? "Income" : "Expense", label, money.format(amount)]
      .map((value) => "<td>" + esc(value) + "</td>").join("") + "</tr>").join("");

  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>2027 Planner preview</title>
  <style>
    body{margin:0;background:#fff;color:#000;font:400 16px/1.55 Inter,system-ui,sans-serif;color-scheme:light}
    main{max-width:750px;margin:auto;padding:clamp(28px,6vw,56px) 22px 64px}
    h1,h2{line-height:1.2;letter-spacing:-.035em}h1{font-size:clamp(32px,6vw,42px);margin:0 0 24px}
    h2{font-size:24px;margin:0 0 16px}section{margin-top:38px}
    p{margin:6px 0;white-space:pre-wrap;overflow-wrap:anywhere}ul{margin:0;padding-left:20px}
    .goals{list-style:none;padding:0}.goals li{display:flex;gap:10px;align-items:baseline;margin:5px 0}
    .check{display:inline-block;width:14px;height:14px;flex:none;border:1.5px solid #000;border-radius:2px;line-height:14px;text-align:center;font-size:13px;transform:translateY(2px)}
    .checked{font-weight:700}
    table{width:100%;border-collapse:collapse;font-size:14px}td,th{border:1px solid #777;padding:8px;text-align:left;overflow-wrap:anywhere}
    th{font-weight:700}td:last-child,th:last-child{text-align:right}
  </style>
  <main><h1>2027 Planner</h1><p>${completed} of ${total} goals complete.</p>${months}
  <section><h2>Annual goals</h2>${list(ANNUAL)}</section>
  <section><h2>Habits</h2>${list(habits)}</section>
  <section><h2>Learning log</h2>${learning.length ? list(learning) : "<p>No learning entries recorded.</p>"}</section>
  ${state.motivation ? `<section><h2>Motivation</h2><p>${esc(state.motivation)}</p></section>` : ""}
  <section><h2>Income and expenses</h2>${transactions ? "" : "<p>No transactions recorded.</p>"}
  <table><thead><tr><th>Date</th><th>Type</th><th>Description</th><th>Amount (INR)</th></tr></thead><tbody>${transactions}</tbody></table></section>
  </main></html>`;
}

function previewPlannerDocument() {
  const url = URL.createObjectURL(new Blob([plannerPreviewHtml()], { type: "text/html;charset=utf-8" }));
  window.open(url, "_blank", "noopener");
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

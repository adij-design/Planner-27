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
  const green = "24543B";
  const muted = "516456";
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
    const border = { style: BorderStyle.SINGLE, size: 4, color: "DCE7DB" };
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
          shading: { fill: index === 0 ? "E4F0E2" : index % 2 ? "FFFFFF" : "F7FAF6" },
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
    metric("Monthly goals completed", completed + " of " + total),
    heading("Annual goals"), ...ANNUAL.map(bullet), heading("Monthly goals and reviews"));

  MONTHS.forEach((name, index) => {
    const review = state.reviews[index] || {};
    const [done, count] = stats(index);
    children.push(heading(name, HeadingLevel.HEADING_2), metric("Goals complete", done + " of " + count));
    tasks(index).forEach(({ id, label, cat }) => children.push(new Paragraph({
      bullet: { level: 0 },
      children: [
        new TextRun({ text: state.done[id] ? "Complete  " : "Incomplete  ", bold: true, color: state.done[id] ? green : muted }),
        new TextRun(label), new TextRun({ text: " (" + cat + ")", color: muted }),
      ],
    })));
    children.push(metric("Monthly score", score(review.score)));
    for (const [key, label] of [["win", "Biggest achievement"], ["challenge", "Challenges or lessons"], ["next", "Next month’s priorities"]]) {
      if (review[key]) children.push(metric(label, review[key]));
    }
  });

  children.push(heading("Habits"));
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
    styles: { default: {
      document: { run: { font: "Inter", size: 22, color: "1C2A21" }, paragraph: { spacing: { after: 90, line: 265 } } },
      title: { run: { font: "Inter", size: 60, bold: true, color: green }, paragraph: { spacing: { after: 140 }, keepNext: true } },
      heading1: { run: { font: "Inter", size: 34, bold: true, color: green }, paragraph: { spacing: { before: 250, after: 100 }, keepNext: true } },
      heading2: { run: { font: "Inter", size: 27, bold: true, color: green }, paragraph: { spacing: { before: 150, after: 75 }, keepNext: true } },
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

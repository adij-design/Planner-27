let spreadsheetWriter;

function loadSpreadsheetWriter() {
  if (!spreadsheetWriter) {
    spreadsheetWriter = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "./vendor/xlsx-0.20.3.min.js";
      script.onload = () => resolve(window.XLSX);
      script.onerror = () => {
        spreadsheetWriter = undefined;
        script.remove();
        reject(new Error("Could not load the spreadsheet exporter."));
      };
      document.head.append(script);
    });
  }
  return spreadsheetWriter;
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

function makePlannerWorkbook(xlsx) {
  const workbook = xlsx.utils.book_new();

  function addTab(name, headers, rows, widths) {
    const sheet = xlsx.utils.aoa_to_sheet([headers, ...rows]);
    sheet["!cols"] = widths.map((wch) => ({ wch }));
    if (rows.length) sheet["!autofilter"] = { ref: sheet["!ref"] };
    xlsx.utils.book_append_sheet(workbook, sheet, name);
  }

  addTab("Monthly Goals", ["Month", "Goal", "Category", "Status", "Goal ID"],
    MONTHS.flatMap((name, index) => tasks(index).map((goal) => [
      name, goal.label, goal.cat, state.done[goal.id] ? "Complete" : "Incomplete", goal.id,
    ])), [16, 58, 18, 16, 20]);

  addTab("Annual Goals", ["Goal"], ANNUAL.map((goal) => [goal]), [64]);

  addTab("Habits", ["Frequency", "Period", "Habit", "Target", "Count", "Status"],
    habitExportRows(), [14, 16, 41, 12, 12, 17]);

  addTab("Monthly Reviews",
    ["Month", "Goals complete", "Total goals", "Score (0–10)", "Biggest achievement", "Challenges or lessons", "Next month’s priorities"],
    MONTHS.map((name, index) => {
      const review = state.reviews[index] || {};
      const [complete, total] = stats(index);
      const score = review.score === "" || review.score == null ? null : Number(review.score);
      return [name, complete, total, score, review.win, review.challenge, review.next];
    }), [16, 19, 16, 16, 45, 45, 45]);

  addTab("Learning Log", ["Date", "Topic", "Category", "Minutes", "Notes", "Entry ID"],
    state.learning.map(({ date, topic, category, minutes, notes, id }) =>
      [date, topic, category, minutes, notes, id]), [15, 39, 28, 12, 52, 20]);

  addTab("Motivation", ["Saved motivation line"], state.motivation ? [[state.motivation]] : [], [78]);

  addTab("Income and Expenses", ["Date", "Type", "Description", "Amount (INR)", "Transaction ID"],
    state.entries.map(({ date, type, label, amount, id }) =>
      [date, type === "income" ? "Income" : "Expense", label, amount, id]), [15, 15, 44, 19, 20]);

  return workbook;
}

async function exportSpreadsheet(button) {
  button.disabled = true;
  const status = document.querySelector("#spreadsheet-export-status");
  status.textContent = "Preparing your spreadsheet…";
  try {
    const xlsx = await loadSpreadsheetWriter();
    xlsx.writeFileXLSX(makePlannerWorkbook(xlsx), "2027-planner.xlsx", { compression: true });
    status.textContent = "Spreadsheet downloaded.";
  } catch {
    status.textContent = "Could not export the spreadsheet. Try again.";
  } finally {
    button.disabled = false;
  }
}

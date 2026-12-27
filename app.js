const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const PLAN = [
  [
    "Build & create",
    [
      "AI|Explore AI tools, Claude and Codex",
      "Design|Start digital product 1",
      "Content|Create YouTube videos",
      "Design|Design portfolio website",
      "Design|Complete UX case study 1",
      "Finance|Start income and expense tracking",
      "Experience|Read book 1",
      "Personal|Start consistent fitness routine",
    ],
  ],
  [
    "Business & finance",
    [
      "Business|Start AI and design agency",
      "Business|Reach out to startups",
      "Business|Learn client acquisition",
      "Finance|Get 1–2 freelance clients",
      "Business|Learn sales & marketing",
      "Learning|Develop entrepreneurial mindset",
      "Finance|Explore multiple income sources",
      "Finance|Review planned SIP contributions",
      "Finance|Set monthly spending budget",
      "Content|Continue YouTube videos",
    ],
  ],
  [
    "Travel & personality",
    [
      "Experience|Explore state 1 of 4",
      "Experience|Take a solo trip",
      "Experience|Explore new foods and places",
      "Experience|Document memorable moments",
      "Personal|Improve strength, fashion & grooming",
      "Personal|Try new outfits",
      "Shakha|Start regular Shakha",
      "Learning|Improve social communication",
      "Experience|Read book 2",
    ],
  ],
  [
    "Technical learning",
    [
      "AI|Learn design engineering and vibe coding",
      "AI|Learn automation workflows",
      "Design|Complete and launch digital product 1",
      "Design|Complete UX case study 2",
      "Career|Search and apply for internships",
      "Career|Participate in design hackathon",
      "Learning|Improve spoken English",
    ],
  ],
  [
    "Professional identity",
    [
      "Design|Publish portfolio website",
      "Design|Complete UX case study 3",
      "Career|Reach out to industry professionals",
      "Career|Attend a design or technology event",
      "Career|Improve presentation skills",
      "Career|Prepare internship interviews",
      "Shakha|Maintain daily Shakha & Sampark",
      "Experience|Read book 3",
    ],
  ],
  [
    "Industry exposure",
    [
      "Career|Start internship",
      "Career|Learn professional product development",
      "Learning|Improve workplace communication",
      "Career|Build industry connections",
      "Career|Learn from experienced designers",
      "Shakha|Focus on responsibilities",
      "Personal|Maintain discipline & punctuality",
      "Finance|Review progress",
    ],
  ],
  [
    "Guru Pujan",
    [
      "Shakha|Participate in Guru Pujan",
      "Shakha|Plan Guru Dakshina contribution",
      "Career|Continue internship",
      "Ghosh|Learn Venu & Turya",
      "Learning|Learn about Bharat",
      "Shakha|Take more responsibilities",
      "Review|Review first six months",
      "Experience|Read book 4",
      "Experience|Explore state 2 of 4",
    ],
  ],
  [
    "Shakha & Ghosh",
    [
      "Ghosh|Build Ghosh Pathak",
      "Ghosh|Improve Venu and Turya",
      "Ghosh|Participate in Ghosh Shivir if scheduled",
      "Shakha|Maintain Shakha & Sampark",
      "Shakha|Build new friendships",
      "Shakha|Attend Karyakarta Vikas Varg if scheduled",
      "Personal|Maintain fitness and discipline",
      "Shakha|Improve leadership",
    ],
  ],
  [
    "Practice & preparation",
    [
      "Shakha|Focus on regular Shakha",
      "Ghosh|Practice Ghosh consistently",
      "Ghosh|Prepare Pathak for Vijay Dashmi",
      "Shakha|Improve coordination",
      "Shakha|Take organisational responsibilities",
      "Personal|Maintain punctuality",
      "Experience|Read book 5",
      "Review|Prepare final quarter",
    ],
  ],
  [
    "Performance & leadership",
    [
      "Shakha|Participate in Vijay Dashmi",
      "Ghosh|Perform with Ghosh Pathak",
      "Shakha|Improve team management",
      "Shakha|Maintain regular Shakha and Sampark",
      "Experience|Document memorable moments",
      "Experience|Explore state 3 of 4",
      "Content|Create travel and lifestyle content",
      "Personal|Review fitness progress",
    ],
  ],
  [
    "Freelancing & growth",
    [
      "Finance|Focus on freelancing",
      "Business|Acquire new clients",
      "Business|Improve sales and marketing",
      "Design|Launch digital product 2",
      "Finance|Work toward annual income goal",
      "Content|Explore YouTube monetisation",
      "Finance|Develop multiple income sources",
      "Career|Attend a conference or hackathon",
      "Finance|Review income, expenses and savings",
    ],
  ],
  [
    "Career & reflection",
    [
      "Career|Secure winter internship",
      "Design|Update portfolio",
      "AI|Review design engineering skills",
      "AI|Review AI learning",
      "Experience|Explore state 4 of 4",
      "Experience|Read book 6",
      "Finance|Review annual ₹10 lakh target",
      "Shakha|Review Shakha & Ghosh achievements",
      "Personal|Review fitness, fashion and communication",
      "Review|Celebrate achievements and plan 2028",
    ],
  ],
];
const HABITS = {
  daily: [
    ["Balanced meals", 1],
    ["Consistent sleep", 1],
    ["English practice", 1],
    ["Grooming / facewash / perfume", 1],
    ["Shakha attendance", 1],
    ["Punctuality & discipline", 1],
  ],
  weekly: [
    ["Gym sessions", 5],
    ["Explore AI tools", 1],
    ["Ghosh / Venu / Turya practice", 3],
    ["Friends & Sampark", 1],
    ["Industry networking", 1],
    ["Create content", 1],
    ["Movies or documentaries", 1],
    ["Weekly review", 1],
  ],
  monthly: [
    ["YouTube videos", 2],
    ["Ghosh Abhyas Varg", 2],
    ["Welcome new Swayamsevak", 1],
    ["Track income & expenses", 1],
    ["Review planned SIP", 1],
    ["Review travel budget", 1],
    ["Review clothing & grooming budget", 1],
    ["Review fitness and strength", 1],
    ["Monthly goal review", 1],
  ],
};
const ANNUAL = [
  "Master AI, Claude, Codex and vibe coding",
  "Become a Design Engineer",
  "Earn ₹10 lakh in 2027",
  "Launch 2 functional digital products",
  "Complete 3 UX case studies",
  "Get internship at a reputed company",
  "Build Ghosh Pathak and learn Venu & Turya",
  "Improve fitness, fashion and personality",
  "Become a consistent content creator",
  "Explore 4 new states",
  "Read 6 books",
];
const KEY = "aditya-planner-2027-v1:" + location.pathname.replace(/[^/]*$/, "");
const emptyState = {
  done: {},
  habit: {},
  entries: [],
  learning: [],
  reviews: {},
  extra: {},
};
let state = structuredClone(emptyState);
try {
  const old = JSON.parse(localStorage.getItem(KEY));
  if (old && typeof old === "object") state = { ...state, ...old };
} catch {}
let tab = "home",
  month = new Date().getFullYear() === 2027 ? new Date().getMonth() : 0,
  habitTab = "daily",
  date = "2027-01-01",
  installEvent;
const now = new Date();
if (now.getFullYear() === 2027) date = localDate(now);
function localDate(d) {
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}
function save(sync = true) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    if (sync) queueCloudSync();
    return true;
  } catch {
    alert("Storage is full or unavailable. Export a backup.");
    return false;
  }
}
function esc(s) {
  return String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function tasks(m) {
  return [
    ...PLAN[m][1].map((s, i) => ({
      id: m + "-" + i,
      cat: s.split("|")[0],
      label: s.split("|")[1],
    })),
    ...(state.extra[m] || []),
  ];
}
function stats(m) {
  let t = m === undefined ? MONTHS.flatMap((_, i) => tasks(i)) : tasks(m);
  return [t.filter((x) => state.done[x.id]).length, t.length];
}
function pct(a, b) {
  return b ? Math.round((a / b) * 100) : 0;
}
function bar(a, b) {
  return (
    '<div class="progress" aria-label="' +
    pct(a, b) +
    ' percent complete"><div class="fill" style="width:' +
    pct(a, b) +
    '%"></div></div>'
  );
}
function money(n) {
  return (
    "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })
  );
}
function totals(filter) {
  let e = state.entries.filter(filter);
  return [
    e
      .filter((x) => x.type === "income")
      .reduce((a, x) => a + Number(x.amount), 0),
    e
      .filter((x) => x.type === "expense")
      .reduce((a, x) => a + Number(x.amount), 0),
  ];
}
const icons = {
  home: '<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  habits:
    '<path d="M20 6 9 17l-5-5"/><path d="M20 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10"/>',
  learning:
    '<path d="M12 7C8 4 5 4 2 5v15c4-2 7-1 10 1 3-2 6-3 10-1V5c-3-1-6-1-10 2zm0 0v14"/>',
  finance:
    '<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 10h18m-5 5h2"/>',
  settings:
    '<path d="M4 7h6m4 0h6M4 17h2m4 0h10"/><circle cx="12" cy="7" r="2.5"/><circle cx="8" cy="17" r="2.5"/>',
};
function nav() {
  document.querySelector("#nav").innerHTML = [
    ["home", "Home"],
    ["habits", "Habits"],
    ["calendar", "Calendar"],
    ["finance", "Expenses"],
  ]
    .map(
      ([k, v]) =>
        '<button class="navbtn ' +
        (tab === k || (k === "habits" && tab === "learning") ? "active" : "") +
        '" onclick="go(\'' +
        k +
        "')\" " +
        (tab === k || (k === "habits" && tab === "learning")
          ? 'aria-current="page"'
          : "") +
        '><span class="nav-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
        icons[k] +
        "</svg></span>" +
        v +
        "</button>",
    )
    .join("");
}
function header(sub, title) {
  return (
    '<header><div><div class="eyebrow">' +
    sub +
    "</div><h1>" +
    title +
    '</h1></div><button class="year" style="border:0" onclick="go(\'settings\')" aria-label="Settings">Settings</button></header>'
  );
}
function check(t) {
  let done = !!state.done[t.id];
  return (
    '<label class="goal ' +
    (done ? "done" : "") +
    '"><input type="checkbox" ' +
    (done ? "checked" : "") +
    " onchange=\"toggle('" +
    t.id +
    '\',this.checked)"><span class="goaltext"><small>' +
    esc(t.cat) +
    "</small>" +
    esc(t.label) +
    "</span></label>"
  );
}
function monthGrid() {
  return (
    '<div class="monthgrid">' +
    MONTHS.map((m, i) => {
      let [a, b] = stats(i);
      return (
        '<button class="month ' +
        (month === i ? "active" : "") +
        '" onclick="openMonth(' +
        i +
        ')"><b>' +
        m.slice(0, 3) +
        "</b><small>" +
        a +
        "/" +
        b +
        " done</small>" +
        bar(a, b) +
        "</button>"
      );
    }).join("") +
    "</div>"
  );
}
let showAllHome = false,
  addOpen = false;
const quotes = [
  "Small steps today create the life you want tomorrow.",
  "Be patient with yourself. Every little step is growth.",
  "Discipline is choosing what matters most over what feels easy.",
  "Don't wait for the perfect moment. Grow where you are.",
  "A little progress every day adds up.",
  "Build the life you keep imagining.",
  "Every effort is a seed. Keep showing up.",
];
function gardenPlantCount(completed) {
  return 4 + 2 * completed + Math.floor(completed / 2);
}

function garden(completed, total) {
  const varieties = ["clover", "daisy", "tulip", "fern", "poppy", "cactus", "iris", "sapling", "cosmos"];
  const flowers = Array.from({ length: gardenPlantCount(completed) }, (_, index) => {
    const row = index % 3;
    const column = Math.floor(index / 3);
    // Spread each wave of blooms across the bed without moving existing plants.
    const fraction = (0.12 + column * 0.618 + row * 0.31) % 1;
    const left = 8 + 84 * fraction;
    const bottom = 22 + (2 - row) * 24 + 6 * Math.sin(index * 2.4);
    const variety = varieties[index % varieties.length];
    return `<span class="garden-plant ${variety}" style="--left:${left}%;--bottom:${bottom}px;--row:${row}">
      <i class="garden-stem"></i><i class="garden-leaf"></i><i class="garden-petals"></i>
    </span>`;
  }).join("");
  return `<section class="plot">
    <div class="plot-copy">
      <div>
        <h2 aria-label="${completed} of ${total} goals complete" aria-live="polite">
          ${completed}<span>/${total}</span>
        </h2>
        <p>${MONTHS[month]} goals complete</p>
      </div>
      <button class="garden-add" aria-label="Add a new goal" onclick="addOpen=true;render()">
        <span aria-hidden="true">+</span> Add goal
      </button>
    </div>
    <div class="garden-art" aria-hidden="true">
      ${flowers}
    </div>
  </section>`;
}
function homeCheck(t) {
  const done = !!state.done[t.id];
  return `<label class="goal routine${done ? " done" : ""}">
    <span class="goal-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m4 13 4 4 9-9M18 3v4m-2-2h4M19 14v4m-2-2h4"/></svg></span>
    <span class="goaltext"><span>${esc(t.label)}</span><small class="goal-label">${esc(t.cat)}</small></span>
    <input type="checkbox" ${done ? "checked" : ""} onchange="toggle('${esc(t.id)}',this.checked)">
  </label>`;
}
function motivationCard(today) {
  const message = state.motivation || quotes[(today.getDate() - 1) % quotes.length];
  return `<div class="quote-card motivation">
    <label for="motivation-line">Motivation</label>
    <textarea id="motivation-line" rows="2" maxlength="220"
      onchange="saveMotivation(this)">${esc(message)}</textarea>
    <button type="button" class="icon-button" aria-label="Show another motivation line"
      title="Show another motivation line" onclick="refreshMotivation()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 7v5h-5M4 17v-5h5M6 7a7 7 0 0 1 11-1l3 6M4 12l3 6a7 7 0 0 0 11-1"/>
      </svg>
    </button>
  </div>`;
}

function saveMotivation(field) {
  const message = field.value.trim();
  if (message) state.motivation = message;
  else delete state.motivation;
  field.value = message || quotes[(new Date().getDate() - 1) % quotes.length];
  save();
}

function refreshMotivation() {
  const field = document.querySelector("#motivation-line");
  field.value = quotes[(quotes.indexOf(field.value) + 1) % quotes.length];
  saveMotivation(field);
}

function home() {
  let [a, b] = stats(),
    [x, y] = stats(month),
    list = tasks(month),
    today = new Date(),
    day = today.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  return (
    '<header class="home-header"><div><p class="date-line">' +
    esc(day) +
    '</p><h1>Hey, Aditya!</h1></div><button class="icon-button" onclick="go(\'settings\')" aria-label="Settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    icons.settings +
    "</svg></button></header>" +
    garden(x, y) +
    '<section><div class="section-title checklist-heading"><h2>Monthly goals</h2><button class="text-link" onclick="openMonth(' +
    month +
    ')">View calendar</button></div><div class="routines">' +
    list
      .slice(0, showAllHome ? list.length : 5)
      .map(homeCheck)
      .join("") +
    "</div>" +
    (list.length > 5
      ? '<button class="show-more" onclick="showAllHome=!showAllHome;render()">' +
        (showAllHome
          ? "Show fewer goals"
          : "View all " + list.length + " goals") +
        "</button>"
      : "") +
    motivationCard(today) +
    '<button class="year-link" onclick="go(\'calendar\')">2027 progress <b>' +
    a +
    " of " +
    b +
    " goals</b></button></section>" +
    (addOpen
      ? '<div class="sheet-overlay" onclick="if(event.target===this){addOpen=false;render()}"><form class="sheet" role="dialog" aria-modal="true" aria-label="Add a goal" onsubmit="addGoal(event);addOpen=false;showAllHome=true;render()"><div class="row"><h2>Plant a new goal</h2><button type="button" class="icon-button" aria-label="Close" onclick="addOpen=false;render()">×</button></div><p class="small">Add a goal to ' +
        MONTHS[month] +
        '.</p><div class="field"><label for="newGoal">Goal</label><input id="newGoal" name="goal" required maxlength="150" placeholder="What do you want to achieve?"></div><div class="field"><label for="newCat">Category</label><select name="category" id="newCat"><option>Personal</option><option>Learning</option><option>AI</option><option>Design</option><option>Career</option><option>Content</option><option>Finance</option><option>Business</option><option>Experience</option><option>Shakha</option><option>Ghosh</option></select></div><button class="btn">Add goal</button></form></div>'
      : "")
  );
}
function calendar() {
  let [a, b] = stats(month),
    r = state.reviews[month] || {};
  return (
    header("Monthly roadmap", "Year calendar") +
    monthGrid() +
    '<section class="section"><div class="section-title"><h2>' +
    MONTHS[month] +
    '</h2><span class="pill">' +
    a +
    "/" +
    b +
    ' complete</span></div><p class="muted">' +
    PLAN[month][0] +
    '</p><div class="card">' +
    bar(a, b) +
    tasks(month).map(check).join("") +
    '</div><form class="card" onsubmit="addGoal(event)"><h3>Add a personal goal</h3><div class="field"><input name="goal" placeholder="e.g. Finish a Figma prototype" required maxlength="150"></div><button class="btn">Add goal</button></form></section><form class="card section" onsubmit="review(event)"><h2>Monthly reflection</h2>' +
    [
      ["win", "Biggest achievement"],
      ["challenge", "Challenges / lessons"],
      ["next", "Next month’s top priorities"],
    ]
      .map(
        ([k, l]) =>
          '<div class="field"><label>' +
          l +
          '</label><textarea name="' +
          k +
          '" rows="2">' +
          esc(r[k]) +
          "</textarea></div>",
      )
      .join("") +
    '<div class="field"><label>Overall performance (0–10)</label><input type="number" min="0" max="10" name="score" value="' +
    esc(r.score ?? "") +
    '"></div><button class="btn">Save reflection</button></form><section class="section"><h2>Main goals for 2027</h2><div class="card">' +
    ANNUAL.map((t) => '<div class="listentry">' + esc(t) + "</div>").join("") +
    "</div></section>"
  );
}
function period() {
  if (habitTab === "daily") return date;
  if (habitTab === "monthly") return date.slice(0, 7);
  let d = new Date(date + "T12:00:00");
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return localDate(d);
}
function modeSwitch(active) {
  return (
    '<div class="mode-switch"><button class="' +
    (active === "habits" ? "active" : "") +
    '" onclick="go(\'habits\')">Habits</button><button class="' +
    (active === "learning" ? "active" : "") +
    '" onclick="go(\'learning\')">Learning log</button></div>'
  );
}
function habitView() {
  let k = habitTab + ":" + period(),
    v = state.habit[k] || {},
    list = HABITS[habitTab],
    a = list.filter((_, i) => (v[i] || 0) >= list[i][1]).length;
  return (
    header("2027", "My habits") +
    modeSwitch("habits") +
    '<div class="field"><label>Tracking date</label><input type="date" min="2027-01-01" max="2027-12-31" value="' +
    date +
    '" onchange="if(this.value && this.validity.valid) date=this.value;render()"></div><div class="tabs">' +
    Object.keys(HABITS)
      .map(
        (t) =>
          '<button class="' +
          (t === habitTab ? "selected" : "") +
          '" onclick="habitTab=\'' +
          t +
          "';render()\">" +
          t[0].toUpperCase() +
          t.slice(1) +
          "</button>",
      )
      .join("") +
    '</div><div class="hero"><div class="eyebrow">' +
    esc(period()) +
    "</div><h2>" +
    a +
    " of " +
    list.length +
    " habits complete</h2>" +
    bar(a, list.length) +
    '</div><div class="card section">' +
    list
      .map(
        ([name, target], i) =>
          '<div class="habitrow"><div><b>' +
          name +
          '</b><div class="small">Target: ' +
          target +
          '</div></div><div class="stepper"><button aria-label="Decrease ' +
          esc(name) +
          '" onclick="bump(' +
          i +
          ',-1)">−</button><span>' +
          Math.min(v[i] || 0, 999) +
          "/" +
          target +
          '</span><button aria-label="Increase ' +
          esc(name) +
          '" onclick="bump(' +
          i +
          ',1)">+</button></div></div>',
      )
      .join("") +
    '</div><p class="small">Daily, weekly and monthly counts are saved separately for each period.</p>'
  );
}
function learning() {
  let min = state.learning.reduce((a, b) => a + Number(b.minutes || 0), 0);
  return (
    header("Build skills every day", "Learning log") +
    modeSwitch("learning") +
    '<div class="statgrid"><div class="card"><div class="small">Time learned</div><div class="amount">' +
    (min / 60).toFixed(1) +
    'h</div></div><div class="card"><div class="small">Sessions</div><div class="amount">' +
    state.learning.length +
    '</div></div></div><form class="card section" onsubmit="addLearning(event)"><h2>New learning session</h2><div class="field"><label>Topic</label><input name="topic" required placeholder="e.g. Claude, UX research"></div><div class="field"><label>Category</label><select name="category"><option>AI & automation</option><option>Design engineering</option><option>UX & product design</option><option>Business & marketing</option><option>English & communication</option><option>Ghosh & culture</option><option>Reading</option><option>Other</option></select></div><div class="field"><label>Date</label><input type="date" name="date" value="' +
    date +
    '" min="2027-01-01" max="2027-12-31" required></div><div class="field"><label>Minutes</label><input name="minutes" type="number" min="1" max="1440" required placeholder="30"></div><div class="field"><label>What did you learn?</label><textarea name="notes" rows="3" placeholder="Takeaways, links or next steps"></textarea></div><button class="btn">Save learning</button></form><section class="section"><h2>Recent learning</h2><div class="card">' +
    (state.learning.length
      ? [...state.learning]
          .reverse()
          .map(
            (e) =>
              '<div class="listentry"><div class="row"><b>' +
              esc(e.topic) +
              '</b><span class="pill">' +
              e.minutes +
              ' min</span></div><p class="small">' +
              esc(e.category) +
              " · " +
              esc(e.date) +
              "</p><p>" +
              esc(e.notes) +
              "</p><button class=\"back\" onclick=\"del('learning','" +
              e.id +
              "')\">Delete</button></div>",
          )
          .join("")
      : '<p class="empty">Your learning sessions will appear here.</p>') +
    "</div></section>"
  );
}
function finance() {
  let [i, e] = totals(() => true),
    [mi, me] = totals((x) =>
      x.date.startsWith("2027-" + String(month + 1).padStart(2, "0")),
    );
  return (
    header("2027", "Expenses & income") +
    '<div class="hero"><div class="eyebrow">2027 income target</div><div class="big">' +
    money(i) +
    "</div>" +
    bar(Math.min(i, 1000000), 1000000) +
    "<p>of ₹10,00,000 · " +
    pct(i, 1000000) +
    '%</p></div><section class="section"><div class="row"><h2>' +
    MONTHS[month] +
    '</h2><select aria-label="Finance month" onchange="month=Number(this.value);render()">' +
    MONTHS.map(
      (m, j) =>
        '<option value="' +
        j +
        '" ' +
        (j === month ? "selected" : "") +
        ">" +
        m +
        "</option>",
    ).join("") +
    '</select></div><div class="statgrid spaced"><div class="card"><div class="small">Income</div><div class="amount">' +
    money(mi) +
    '</div></div><div class="card"><div class="small">Expenses</div><div class="amount">' +
    money(me) +
    '</div></div></div><div class="card row"><span>Yearly net cash flow</span><b>' +
    money(i - e) +
    '</b></div></section><form class="card section" onsubmit="addMoney(event)"><h2>Log transaction</h2><div class="field"><label>Type</label><select name="type"><option value="income">Income</option><option value="expense">Expense</option></select></div><div class="field"><label>Description</label><input name="label" required placeholder="Freelance, travel, clothing…"></div><div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" max="100000000" step="0.01"></div><div class="field"><label>Date</label><input name="date" type="date" min="2027-01-01" max="2027-12-31" value="' +
    date +
    '" required></div><button class="btn">Save transaction</button></form><section class="section"><h2>Transactions</h2><div class="card">' +
    (state.entries.length
      ? [...state.entries]
          .reverse()
          .map(
            (x) =>
              '<div class="listentry"><div class="row"><b>' +
              esc(x.label) +
              '</b><b style="color:' +
              (x.type === "income" ? "#287044" : "#b34b4b") +
              '">' +
              (x.type === "income" ? "+" : "−") +
              money(x.amount) +
              '</b></div><p class="small">' +
              esc(x.date) +
              " · " +
              esc(x.type) +
              "</p><button class=\"back\" onclick=\"del('entries','" +
              x.id +
              "')\">Delete</button></div>",
          )
          .join("")
      : '<p class="empty">No transactions yet.</p>') +
    "</div></section>"
  );
}
let cloudBackup;
let cloudLoading;
let cloudAccount;
let cloudBusy = false;
let cloudStatus = "";
let cloudTimer;
let cloudQueued = false;
const CLOUD_KEY = KEY + ":sync";

function cloudSettings() {
  const disabled = cloudBusy ? " disabled" : "";
  return '<div class="card"><h2>Firebase sync</h2>' +
    '<p class="small spaced">Your planner saves on this device. Sign in to sync it with Firebase.</p>' +
    (cloudAccount
      ? '<p class="small spaced">' + esc(cloudAccount.email) + '</p>' +
        '<div class="row spaced"><button class="btn" onclick="cloudAction(\'auto\')"' + disabled + '>Sync now</button>' +
        '<button class="btn secondary" onclick="cloudAction(\'restore\')"' + disabled + '>Use cloud data</button></div>' +
        '<div class="row spaced"><button class="btn secondary" onclick="cloudAction(\'save\')"' + disabled + '>Keep this device’s data</button>' +
        '<button class="btn secondary" onclick="cloudAction(\'signout\')"' + disabled + '>Sign out</button></div>'
      : '<button class="btn spaced" onclick="cloudAction(\'signin\')"' + disabled + '>Sign in with Google</button>') +
    '<p id="cloud-status" class="small spaced" role="status">' + esc(cloudStatus) + '</p></div>';
}

function setCloudStatus(message) {
  cloudStatus = message;
  const status = document.querySelector("#cloud-status");
  if (status) status.textContent = message;
}

function loadCloudBackup() {
  if (!cloudLoading) {
    cloudLoading = import("./firebase-backup.js?v=13").then((module) => {
      cloudBackup = module;
      module.watchAccount((account) => {
        cloudAccount = account;
        if (tab === "settings") render();
        if (account) queueCloudSync();
      });
    }).catch((error) => {
      cloudLoading = undefined;
      throw error;
    });
  }
  return cloudLoading;
}

function queueCloudSync() {
  if (!cloudAccount) return;
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(() => cloudAction("auto"), 350);
}

function applyCloudState(payload) {
  const previous = state;
  state = parseBackup(payload);
  if (!save(false)) {
    state = previous;
    throw Error("Could not save the cloud data on this device.");
  }
  render();
}

async function syncCloudState(action) {
  const account = cloudAccount;
  if (!account) return;
  const local = JSON.stringify(state);
  const baseline = JSON.parse(localStorage.getItem(CLOUD_KEY));
  const remote = await cloudBackup.downloadBackup();
  if (account.uid !== cloudAccount?.uid) return;
  if (JSON.stringify(state) !== local) {
    cloudQueued = true;
    return;
  }

  let synced = local;
  if (action === "restore") {
    if (remote === null) {
      setCloudStatus("There’s no cloud data for this account yet.");
      return;
    }
    applyCloudState(remote);
    synced = remote;
  } else if (action === "auto" && baseline && baseline.uid !== account.uid) {
    setCloudStatus("This device has data from another account. Choose which copy to use in Settings.");
    return;
  } else if (action === "auto" && remote !== null && remote !== local &&
      (local === baseline?.payload || local === JSON.stringify(emptyState))) {
    if (document.activeElement?.matches("input, select, textarea") || addOpen) {
      setCloudStatus("Cloud changes are available. Finish editing, then sync in Settings.");
      return;
    }
    applyCloudState(remote);
    synced = remote;
  } else if (action === "save" || local !== remote) {
    const canUpload = action === "save" || (baseline ? remote === baseline.payload : remote === null);
    if (!canUpload) {
      setCloudStatus("This device and Firebase have different data. Choose which copy to keep.");
      return;
    }
    if (new Blob([local]).size > 900000) throw Error("This planner is too large to sync. Use Export JSON.");
    if (!(await cloudBackup.uploadBackup(local, remote))) {
      setCloudStatus("The cloud copy changed while syncing. Sync again to review it.");
      return;
    }
  }

  localStorage.setItem(CLOUD_KEY, JSON.stringify({ uid: account.uid, payload: synced }));
  setCloudStatus("Saved on this device and in Firebase.");
}

async function cloudAction(action) {
  if (cloudBusy) {
    if (action === "auto") cloudQueued = true;
    return;
  }
  if (action === "save" && !confirm("Replace the Firebase copy with the data on this device?")) return;
  if (action === "restore" && !confirm("Replace this device’s planner data with the Firebase copy?")) return;

  cloudBusy = true;
  setCloudStatus("Connecting to Firebase…");
  try {
    if (!cloudBackup) await loadCloudBackup();
    if (action === "signin") {
      cloudAccount = (await cloudBackup.connectAccount()).user;
      await syncCloudState("auto");
    } else if (action === "signout") {
      await cloudBackup.disconnectAccount();
      cloudAccount = null;
      setCloudStatus("Signed out. Your progress is still saved on this device.");
    } else {
      await syncCloudState(action);
    }
  } catch (error) {
    setCloudStatus(error.code || error.name === "TypeError"
      ? "Firebase sync unavailable (" + (error.code || "connection error") + "). Your progress is saved on this device."
      : error.message);
  } finally {
    cloudBusy = false;
    if (tab === "settings") render();
    if (cloudQueued) {
      cloudQueued = false;
      queueCloudSync();
    }
  }
}

window.addEventListener("online", queueCloudSync);
window.addEventListener("focus", queueCloudSync);
document.addEventListener("focusout", (event) => {
  if (event.target.matches("input, select, textarea")) queueCloudSync();
});

function settings() {
  return (
    header("Personal tracker", "Settings") + cloudSettings() +
    '<div class="card"><h2>Install on your phone</h2><p class="small spaced">iPhone: open in Safari, tap Share, then Add to Home Screen. Android: open in Chrome, tap the menu and select Add to Home screen or Install app.</p><button class="btn spaced" onclick="install()">Install app</button></div><div class="card"><h2>Backup your data</h2><p class="small spaced">Download a JSON backup or import one from another device.</p><div class="row spaced"><button class="btn" onclick="exportData()">Export JSON</button><button class="btn secondary" onclick="document.querySelector(\'#import\').click()">Import backup</button></div></div><button class="btn secondary" onclick="go(\'home\')">Back to dashboard</button>'
  );
}
function render() {
  document.querySelector("#app").innerHTML = (
    { home, calendar, habits: habitView, learning, finance, settings }[tab] ||
    home
  )();
  nav();
}
function go(t) {
  tab = t;
  if (t === "settings") loadCloudBackup().catch(() => {});
  addOpen = false;
  render();
  document.getElementById("app").scrollTop = 0;
  scrollTo(0, 0);
}
function openMonth(i) {
  month = i;
  showAllHome = false;
  go("calendar");
}
function toggle(id, checked) {
  state.done[id] = checked;
  save();
  render();
  if (tab === "home" && checked) {
    const [completed] = stats(month);
    const plants = [...document.querySelectorAll(".garden-plant")];
    if (completed > 0) {
      plants.slice(gardenPlantCount(completed - 1)).forEach((plant, index) => {
        plant.style.setProperty("--growth-delay", `${index * 85}ms`);
        plant.classList.add("is-growing");
      });
    }
  }
}
function bump(i, d) {
  let k = habitTab + ":" + period();
  state.habit[k] ??= {};
  state.habit[k][i] = Math.max(0, Math.min(999, (state.habit[k][i] || 0) + d));
  save();
  render();
}
function formData(e) {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.target));
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
function addGoal(e) {
  let f = formData(e);
  (state.extra[month] ??= []).push({
    id: uid(),
    label: f.goal,
    cat: f.category || "Personal",
  });
  save();
  render();
}
function review(e) {
  state.reviews[month] = formData(e);
  save();
  render();
  alert("Reflection saved");
}
function addLearning(e) {
  let f = formData(e);
  state.learning.push({ ...f, minutes: Number(f.minutes), id: uid() });
  save();
  render();
}
function addMoney(e) {
  let f = formData(e);
  state.entries.push({ ...f, amount: Number(f.amount), id: uid() });
  save();
  render();
}
function del(k, id) {
  if (confirm("Delete this entry?")) {
    state[k] = state[k].filter((x) => x.id !== id);
    save();
    render();
  }
}
function exportData() {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }),
  );
  a.download = "aditya-2027-planner-backup.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function parseBackup(payload) {
  const s = JSON.parse(payload);
  if (
    !s ||
    !s.done ||
    !s.habit ||
    !Array.isArray(s.entries) ||
    !Array.isArray(s.learning) ||
    !s.reviews ||
    !s.extra
  )
    throw Error("Invalid format");
  const rows = [
    ...s.entries,
    ...s.learning,
    ...Object.values(s.extra).flat(),
  ];
  if (
    rows.some(
      (row) =>
        !row ||
        typeof row.id !== "string" ||
        !/^[a-zA-Z0-9_-]+$/.test(row.id),
    )
  )
    throw Error("Invalid record");
  return s;
}
document.querySelector("#import").addEventListener("change", async (e) => {
  try {
    const s = parseBackup(await e.target.files[0].text());
    if (confirm("Replace current records with this backup?")) {
      state = s;
      save();
      render();
    }
  } catch {
    alert("Could not import this backup.");
  }
  e.target.value = "";
});
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installEvent = e;
});
async function install() {
  if (installEvent) {
    await installEvent.prompt();
    installEvent = null;
  } else alert("Use Add to Home Screen in Safari or Chrome.");
}
if (location.protocol === "https:" && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
render();

if (location.protocol !== "file:") loadCloudBackup().catch(() => {});

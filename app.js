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
    "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })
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
const NAV_TABS = [
  ["home", "Home"],
  ["habits", "Habits"],
  ["calendar", "Calendar"],
  ["finance", "Finance"],
];

function nav() {
  document.querySelector("#nav").innerHTML = NAV_TABS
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
const GARDEN_PALETTE = [
  ["daisy", "#fff1bb", "#de961f"], ["poppy", "#e97380", "#7f324f"],
  ["tulip", "#ef97b8", "#aa477a"], ["lavender", "#9b85d4", "#5b449f"],
  ["iris", "#8fa2ed", "#575cc1"], ["berry", "#ef8d5e", "#a74949"],
  ["cosmos", "#e7a2dc", "#ffdc73"], ["marigold", "#f4b84b", "#be6f22"],
  ["fern", "#a0cf72", "#497e52"], ["bluebell", "#81b8d7", "#447ca4"],
  ["fan-flower", "#81b8d7", "#447ca4"], ["crown-flower", "#ef8d5e", "#575cc1"],
];

function gardenPlanting(goal, index, columns) {
  // Each goal owns a plot. Its ID determines the flowers, so redraws never reshuffle them.
  let seed = 0;
  for (const letter of goal.id) seed = (Math.imul(seed, 31) + letter.charCodeAt(0)) >>> 0;
  const row = index % 6;
  const column = (Math.floor(index / 6) + row * 7) % columns;
  const [variety, petal, center] = GARDEN_PALETTE[((seed ^ (seed >>> 7)) >>> 0) % GARDEN_PALETTE.length];
  const hasThird = seed % 2 === 0;
  return `<span class="garden-cluster ${variety}${hasThird ? " three-blooms" : ""}" data-goal-id="${esc(goal.id)}"
    style="--column:${column};--row:${row};--petal:${petal};--center:${center};--lean:${seed % 17 - 8}deg">
    <i class="garden-bloom bloom-left"></i><i class="garden-bloom bloom-right"></i>${hasThird ? '<i class="garden-bloom bloom-middle"></i>' : ""}
  </span>`;
}

function garden(completed, total) {
  const allGoals = MONTHS.flatMap((_, index) => tasks(index));
  // Keep the original 102 goals in fixed plots before placing additional personal goals.
  const planned = allGoals.filter((goal) => /^\d+-\d+$/.test(goal.id));
  const extras = allGoals.filter((goal) => !/^\d+-\d+$/.test(goal.id));
  const goals = [...planned, ...extras];
  const columns = Math.max(17, Math.ceil(goals.length / 6));
  const flowers = goals.map((goal, index) =>
    state.done[goal.id] ? gardenPlanting(goal, index, columns) : ""
  ).join("");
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
      <div class="garden-starters">
        ${[0, 2, 10, 7, 11, 6, 9, 1].map((varietyIndex, index) => {
          const [variety, petal, center] = GARDEN_PALETTE[varietyIndex];
          return `<span class="garden-starter ${variety}" style="--petal:${petal};--center:${center};--position:${7 + index * 12}%">
            <i class="garden-bloom"></i>
          </span>`;
        }).join("")}
      </div>
      <div class="garden-plots" style="--columns:${columns}">${flowers}</div>
    </div>
  </section>`;
}
// MingCute icons by MingCute Design, licensed under Apache 2.0.
const goalIcons = {
  "ai": "<path fill=\"currentColor\" d=\"M16 14.057c-.063 1.1-.843 1.88-1.943 1.943H9.943c-.445-.026-.846-.153-1.198-.435c-.47-.377-.711-.915-.745-1.508V9.943c.026-.445.153-.846.435-1.198c.377-.47.915-.711 1.508-.745h4.114c1.1.063 1.88.843 1.943 1.943Zm-5.994-4.051v3.988h3.988v-3.988ZM20 8h1l.259.034c.842.226.996 1.396.241 1.832c-.398.23-1.148.134-1.5.134v4h1l.259.034c.842.226.996 1.396.241 1.832c-.398.23-1.148.134-1.5.134c0 .262.028 1.092-.036 1.485a3.03 3.03 0 0 1-2.479 2.479c-.393.064-1.223.036-1.485.036v1l-.034.259c-.226.842-1.396.996-1.832.241c-.23-.398-.134-1.148-.134-1.5h-4v1l-.034.259c-.226.842-1.396.996-1.832.241C7.904 21.102 8 20.352 8 20c-.262 0-1.092.028-1.485-.036a3.03 3.03 0 0 1-2.479-2.479C3.972 17.092 4 16.262 4 16H3l-.259-.034c-.842-.226-.996-1.396-.241-1.832C2.898 13.904 3.648 14 4 14v-4H3l-.259-.034C1.899 9.74 1.745 8.57 2.5 8.134C2.898 7.904 3.648 8 4 8c0-.262-.028-1.092.036-1.485a3.03 3.03 0 0 1 2.479-2.479C6.908 3.972 7.738 4 8 4V3l.034-.259c.226-.842 1.396-.996 1.832-.241c.23.398.134 1.148.134 1.5h4c0-.352-.096-1.102.134-1.5c.436-.755 1.606-.601 1.832.241L16 3v1c.262 0 1.092-.028 1.485.036a3.03 3.03 0 0 1 2.479 2.479C20.028 6.908 20 7.738 20 8M6.836 6.016c-.515.085-.816.527-.836 1.024v9.92c.011.283.09.54.295.745s.462.284.745.295h9.92c.283-.011.54-.09.745-.295s.284-.462.295-.745V7.04c-.025-.622-.418-1.015-1.04-1.04H7.04Z\"/>",
  "product": "<path fill=\"currentColor\" d=\"M20.766 16.012c-.117.765-.576 1.381-1.222 1.787l-6.294 3.634c-.814.43-1.686.43-2.5 0l-6.294-3.634a2.59 2.59 0 0 1-1.25-2.165V8.366c.014-.382.081-.74.248-1.086c.223-.462.572-.809 1.002-1.079l6.294-3.634a2.58 2.58 0 0 1 2.5 0l6.294 3.634c.324.203.6.44.817.758c.288.424.414.9.433 1.407v7.268ZM11 19.268v-6.715l-.25-.12l-5.544-3.198v6.399a.54.54 0 0 0 .25.433ZM6.203 7.501l5.546 3.2a.53.53 0 0 0 .5-.001l5.539-3.203l-5.538-3.198a.53.53 0 0 0-.5 0ZM13 19.268l5.544-3.201a.54.54 0 0 0 .25-.433V9.225l-5.543 3.207l-.251.12Z\"/>",
  "video": "<path fill=\"currentColor\" d=\"M10.237 7.593c.348.105.712.315 1.038.473a31 31 0 0 1 3.488 1.978c.413.271 1.41.854 1.626 1.288l.131.561l-.13.562l-.302.362l-.588.426a30.4 30.4 0 0 1-4.6 2.656l-.664.296l-.464.081l-.553-.168l-.42-.395l-.162-.442l-.075-.728a31 31 0 0 1-.064-4.413l.097-1.229l.042-.384l.162-.443l.421-.394l.552-.168Zm.279 6.272a31 31 0 0 0 3.414-1.972a31 31 0 0 0-3.414-1.971a31 31 0 0 0 0 3.943m9.942-10.819c.9.21 1.49.995 1.542 1.897v14.114c-.026.445-.153.846-.435 1.198c-.377.47-.915.711-1.508.745H3.943c-.593-.034-1.131-.275-1.508-.745c-.282-.352-.409-.753-.435-1.198V4.943c.063-1.1.843-1.88 1.943-1.943h16.114ZM4.006 5.006v13.988h15.988V5.006Z\"/>",
  "website": "<path fill=\"currentColor\" d=\"M12.741 8.966a1 1 0 0 1-.607-.466c-.442-.765.297-1.691 1.135-1.466c.254.068.475.238.607.466c.442.765-.297 1.691-1.135 1.466m-3 0a1 1 0 0 1-.607-.466c-.442-.765.297-1.691 1.135-1.466c.254.068.475.238.607.466c.442.765-.297 1.691-1.135 1.466m-3 0a1 1 0 0 1-.607-.466c-.442-.765.297-1.691 1.135-1.466c.254.068.475.238.607.466c.442.765-.297 1.691-1.135 1.466M21 18.057c-.063 1.1-.843 1.88-1.943 1.943H4.943c-.445-.026-.846-.153-1.198-.435c-.47-.377-.711-.915-.745-1.508V5.943c.026-.445.153-.846.435-1.198c.377-.47.915-.711 1.508-.745h14.114c1.1.063 1.88.843 1.943 1.943ZM5 12l.006 5.994h13.988L19 12Zm.006-5.994L5 10h14l-.006-3.994Z\"/>",
  "study": "<path fill=\"currentColor\" d=\"M8.771 15.974c-.797-.186-1.033-1.244-.396-1.754A1.04 1.04 0 0 1 9 14h3c.46.026.865.305.974.771c.15.645-.344 1.193-.974 1.229H9Zm0-4c-1.017-.237-1.017-1.711 0-1.948L9 10h6c.46.026.865.305.974.771c.15.645-.344 1.193-.974 1.229H9ZM9.363 3c1.472-1.32 3.802-1.32 5.274 0H18c1.146.046 1.954.854 2 2v15c-.039.969-.692 1.814-1.676 1.974L18 22H6c-.535-.022-1.03-.202-1.414-.586S4.022 20.535 4 20V5c.046-1.146.854-1.954 2-2Zm6.507 2c.081.34.12.65.13 1c.025.851.141 1.935-1 2H9c-1.141-.065-1.025-1.149-1-2c.01-.35.049-.66.13-1H6v15h12V5ZM10 6h4c-.023-.285-.012-.36-.102-.632c-.553-1.666-2.869-1.845-3.675-.287c-.154.299-.196.589-.223.919\"/>",
  "workout": "<path fill=\"currentColor\" d=\"M10.357 9.393c-.292 1.002-.481 2.035-.49 3.081c1.01-.342 2.109-.289 3.05.225c1.896-1.478 4.623-1.935 6.685-.497c1.492 1.04 2.222 3.083 1.807 4.842c-.305 1.287-1.184 2.473-2.349 3.114c-1.31.721-2.857.913-4.329.98c-1.874.086-3.816-.035-5.65-.439c-1.674-.368-3.343-.979-4.745-1.983c-.384-.275-.769-.588-1.051-.972c-.828-1.128-.143-4.119.205-5.336c.686-2.406 1.904-4.702 3.636-6.52c.49-.515 1.014-1.055 1.622-1.433c.742-.461 1.611-.728 2.467-.876c.848-.148 1.821-.224 2.641.096c.618.242.982.662 1.206 1.282c.596 1.657-.42 3.404-1.697 4.421c-.376.299-.834.605-1.332.622c-.601.02-1.196-.274-1.676-.607m1.545-1.425c.751-.517 1.564-1.452 1.24-2.422c-.937-.259-2.545.096-3.353.617c-.44.285-.87.738-1.228 1.118c-1.849 1.962-3.037 4.542-3.496 7.187c-.121.699-.211 1.424-.134 2.132c.465.48 1.05.833 1.643 1.132c1.924.97 4.087 1.313 6.22 1.404c1.006.043 2.02.034 3.02-.091c.774-.097 1.608-.245 2.291-.646c1.208-.708 1.731-2.167 1.193-3.458c-.755-1.814-2.891-1.938-4.453-1.122a4 4 0 0 0-.746.495c-.336.283-.555.656-1.039.685c-.431.025-.648-.226-.966-.458c-.345-.252-.77-.326-1.188-.268a3 3 0 0 0-.985.341c-.502.268-.897.595-1.467.224c-.55-.358-.56-1.326-.582-1.921c-.023-.607.009-1.216.086-1.818c.149-1.173.442-2.341.88-3.44c.105-.264.215-.591.403-.809a1 1 0 0 1 .979-.325c.534.12.645.597.973.956c.201.22.437.372.709.487\"/>",
  "travel": "<path fill=\"currentColor\" d=\"M5.041 18.5c.784.757 2.469 1.079 3.504 1.244c2.655.421 5.978.384 8.575-.36c.643-.184 1.347-.409 1.839-.884c-.713-.686-2.06-.977-2.998-1.155c-.149-.029-.657-.083-.879-.185c-.686-.315-.777-1.288-.16-1.724c.428-.303.944-.146 1.413-.056l.65.136c1.321.307 3.497.973 3.944 2.447l.083.536l-.081.531c-.144.479-.483.869-.866 1.174c-.846.674-1.957 1.013-2.992 1.26c-3.096.738-7.05.738-10.146 0c-1.317-.315-3.416-.957-3.858-2.434l-.081-.531l.083-.536c.447-1.475 2.623-2.14 3.944-2.447l.65-.136c.562-.107 1.183-.275 1.605.233a1.01 1.01 0 0 1-.352 1.547c-.222.102-.73.156-.879.185c-.938.178-2.285.469-2.998 1.155M11 11.895c-.956-.176-1.851-.673-2.537-1.358C5.324 7.398 7.565 1.998 12 1.998c.946 0 1.883.272 2.682.78c2.878 1.83 3.107 5.989.447 8.124a4.84 4.84 0 0 1-2.129.993V17c-.036.543-.428 1-1 1s-.964-.457-1-1Zm.649-7.873a3 3 0 0 0-1.524.638c-2.339 1.876-.751 5.663 2.226 5.318a3 3 0 0 0 1.524-.638c2.339-1.876.751-5.663-2.226-5.318\"/>",
  "message": "<path fill=\"currentColor\" d=\"M10.094 19.841c-.775.613-1.605 1.051-2.609 1.136c-.521.044-1.056.033-1.35-.476c-.262-.451-.052-1.468-.166-2.031l-.069-.228l-.022-.02l-.513-.359l-.583-.476c-1.124-.985-2.028-2.289-2.456-3.728a7.5 7.5 0 0 1-.036-4.2c1.008-3.589 4.55-5.841 8.082-6.347a11.54 11.54 0 0 1 5.496.546c3.872 1.397 6.776 4.926 6.004 9.203c-.249 1.376-.925 2.645-1.832 3.698c-2.417 2.806-6.376 3.842-9.946 3.282m-2.08-1.026c.579-.265 1.075-.873 1.693-.984c.354-.063.726.05 1.069.093l.605.056c1.483.093 2.992-.145 4.358-.736c3.032-1.309 5.196-4.426 3.872-7.744c-.395-.991-1.071-1.854-1.888-2.535c-3.527-2.94-9.753-2.604-12.572 1.182c-.834 1.12-1.265 2.505-1.121 3.902c.153 1.49.95 2.832 2.055 3.82c.343.307.728.53 1.081.822c.645.533.795 1.332.848 2.124\"/>",
  "career": "<path fill=\"currentColor\" d=\"M7 6c.022-.359.035-.602.15-.948C7.557 3.825 8.69 3.051 9.96 3h4.08c1.27.051 2.403.825 2.81 2.052c.115.346.128.589.15.948h3.057c1.1.063 1.88.843 1.943 1.943v11.114c-.063 1.1-.843 1.88-1.943 1.943H3.943c-.445-.026-.846-.153-1.198-.435c-.47-.377-.711-.915-.745-1.508V7.943c.063-1.1.843-1.88 1.943-1.943Zm-3 6l.006 6.994h15.988L20 12h-7v1l-.034.259c-.226.842-1.396.996-1.832.241c-.23-.398-.134-1.148-.134-1.5Zm.006-3.994L4 10h16l-.006-1.994ZM9.003 6h5.994c-.049-.607-.425-.975-1.037-1h-3.92c-.612.025-.988.393-1.037 1\"/>",
  "design": "<path fill=\"currentColor\" d=\"M18.497 2.158a3.15 3.15 0 0 1 1.781.857c.342.32.83.766 1.101 1.196c.553.879.654 2.022.173 2.959c-.152.298-.338.55-.567.794L9.672 19.278a1 1 0 0 1-.483.267l-4.596 1.061c-.344.057-.678-.014-.932-.267c-.253-.254-.324-.588-.267-.932l1.061-4.596a1 1 0 0 1 .267-.483L16.036 3.015c.661-.62 1.547-.975 2.461-.857M6.339 15.54l-.637 2.758l2.758-.637l8.99-8.99l-2.121-2.121ZM16.743 5.136l2.121 2.121l.675-.675c.173-.189.296-.394.318-.654c.027-.322-.105-.591-.318-.824l-.643-.643c-.276-.253-.618-.387-.992-.289c-.454.119-.894.697-1.161.964\"/>",
  "music": "<path fill=\"currentColor\" d=\"M14 10.721v6.748c-.043 2.291-1.62 4.209-3.937 4.498a4.5 4.5 0 0 1-1.67-.103a4.52 4.52 0 0 1-2.588-1.792a4.53 4.53 0 0 1-.772-3.135c.333-2.671 2.967-4.461 5.574-3.801c.511.129.948.352 1.393.625V6.402c.052-1.309.788-2.331 2.014-2.794l4.078-1.359c.281-.073.458-.094.751-.025c.669.156 1.11.731 1.157 1.4v3.708a2.025 2.025 0 0 1-1.317 1.828Zm-4.815 4.3a2.5 2.5 0 0 0-1.553.82c-1.524 1.714-.087 4.421 2.183 4.138a2.5 2.5 0 0 0 1.553-.82c1.524-1.714.087-4.421-2.183-4.138M14 8.613l3.995-1.338L18 4.387L14.721 5.48c-.451.171-.702.519-.721 1.001Z\"/>",
  "team": "<path fill=\"currentColor\" d=\"M14.974 16.676c-.16-.984-1.005-1.637-1.974-1.676H6a2.1 2.1 0 0 0-.919.223C3.595 15.992 4.079 17.632 4 19a1 1 0 0 1-.102.44c-.402.824-1.663.684-1.872-.211L2 19v-2c.065-2.266 1.734-3.935 4-4h7c.766.022 1.493.209 2.144.623c1.171.744 1.817 2.008 1.856 3.377v2a1 1 0 0 1-.102.44c-.473.967-1.838.599-1.898-.44v-2ZM17 15v-2h2l.407.027C20.931 13.233 21.95 14.498 22 16v2a1.04 1.04 0 0 1-.22.625c-.45.562-1.362.462-1.678-.185A1 1 0 0 1 20 18v-2a1.04 1.04 0 0 0-.22-.625c-.197-.246-.473-.357-.78-.375Zm3.893-5.202a3 3 0 0 1-1.06 1.577c-2.262 1.748-5.482-.419-4.726-3.173a3 3 0 0 1 1.06-1.577c2.262-1.748 5.482.419 4.726 3.173m-3.791-.358c.575 1.176 2.374.301 1.796-.88c-.575-1.176-2.374-.301-1.796.88m-3.206-.975a4.5 4.5 0 0 1-1.381 2.376a4.5 4.5 0 0 1-2.525 1.133c-3.045.329-5.54-2.444-4.886-5.439a4.5 4.5 0 0 1 1.381-2.376A4.5 4.5 0 0 1 9.01 3.026c3.045-.329 5.54 2.444 4.886 5.439m-6.79-.243c.135.45.4.857.754 1.165c1.875 1.631 4.749-.231 4.034-2.609c-.135-.45-.4-.857-.754-1.165c-1.875-1.631-4.749.231-4.034 2.609\"/>",
  "review": "<path fill=\"currentColor\" d=\"M8 11V5a2.1 2.1 0 0 1 .376-1.162c.38-.531.979-.814 1.624-.838h4c1.135.042 1.958.865 2 2v3h4c1.135.042 1.958.865 2 2v9c-.029.799-.474 1.524-1.224 1.84c-.247.104-.509.15-.776.16H4c-1.135-.042-1.958-.865-2-2v-6a2.1 2.1 0 0 1 .376-1.162c.38-.531.979-.814 1.624-.838Zm8-1v9l3.994-.006v-8.988Zm-2.006-4.994h-3.988L10 19h4Zm-9.988 8v5.988L8 19v-6Z\"/>",
  "book": "<path fill=\"currentColor\" d=\"M9.741 8.966C8.899 8.74 8.745 7.57 9.5 7.134c.175-.101.302-.121.5-.134h4c.451.03.844.288.966.741c.176.656-.327 1.217-.966 1.259h-4ZM6.92 21.997C5.253 21.885 4.051 20.684 4 19V5a3.16 3.16 0 0 1 .536-1.709C5.092 2.471 6.025 2.029 7 2h11c.343.013.675.089.976.258c.639.358.997 1.021 1.024 1.742v13c-.037.64-.55 1.124-.722 1.729c-.282.992 1.371 2.045.429 2.978c-.194.192-.439.276-.707.293H7ZM17.416 20a3 3 0 0 1 0-2H7.05c-.557.022-1.037.411-1.037 1s.48.978 1.037 1ZM6 16.177A3.5 3.5 0 0 1 7.01 16H18l-.006-11.994L17.943 4H7.04c-.622.025-1.015.418-1.04 1.04Z\"/>",
  "money": "<path fill=\"currentColor\" d=\"M13 15v.5h1l.259.034c.842.226.996 1.396.241 1.832c-.398.23-1.148.134-1.5.134c0 .174.022.55-.034.759c-.226.842-1.396.996-1.832.241c-.177-.307-.134-.661-.134-1c-.352 0-1.102.096-1.5-.134c-.755-.436-.601-1.606.241-1.832L10 15.5h1V15h-1c-.271-.018-.511-.096-.707-.293a1.01 1.01 0 0 1 .207-1.573c.203-.117.406-.129.632-.134l-.526-1.053c-.077-.183-.116-.306-.104-.507c.052-.871 1.167-1.256 1.746-.603l.146.216l.606 1.211l.606-1.211l.146-.216c.579-.653 1.694-.268 1.746.603c.012.201-.027.324-.104.507L13.868 13c.226.005.429.017.632.134a1.01 1.01 0 0 1 .207 1.573c-.196.197-.436.275-.707.293ZM8.319 6.862c-1.846-1.279-1.786-3.352.332-4.279c1.819-.796 4.879-.796 6.698 0c2.118.927 2.178 3 .332 4.279c3.392 1.592 5.617 5.138 5.288 8.911c-.12 1.368-.599 2.692-1.524 3.723C17.606 21.546 14.612 22 12 22s-5.606-.454-7.445-2.504c-.925-1.031-1.404-2.355-1.524-3.723C2.702 12 4.927 8.454 8.319 6.862m3.167 1.161c-3.738.32-6.788 3.819-6.46 7.576c.069.793.293 1.579.759 2.233C7.109 19.694 9.906 20 12 20c1.524 0 3.141-.148 4.535-.813c1.725-.823 2.466-2.309 2.464-4.186a6.6 6.6 0 0 0-.598-2.735c-1.18-2.596-4.024-4.49-6.915-4.243m.186-4.017a8.3 8.3 0 0 0-1.37.157c-.357.074-.727.17-1.046.352c-.237.135-.316.16-.163.374c.066.092.194.203.279.269c.315.244.688.416 1.062.549a4.6 4.6 0 0 0 3.44-.121c.194-.083 1.131-.573 1.115-.847c-.007-.102-.172-.183-.245-.224c-.817-.467-2.148-.543-3.072-.509\"/>",
  "goal": "<path fill=\"currentColor\" d=\"m15 10.414l-1.828 1.828c-.152.133-.256.209-.454.261a1.01 1.01 0 0 1-1.253-.968c0-.278.113-.502.293-.707L13.586 9V6.586a1.06 1.06 0 0 1 .168-.555l.125-.153l3.535-3.535c.574-.509 1.488-.319 1.679.471l.028.236v1.828h1.829l.236.029c.79.191.98 1.105.471 1.679l-3.536 3.535l-.152.125c-.17.113-.354.158-.555.168Zm2.121-4.95L15.586 7v1.414H17l1.536-1.536c-.159 0-.463.016-.644-.026c-.729-.17-.771-.769-.771-1.388M10.518 9.39c-2.47 1.405-1.744 5.202 1.075 5.583a3.03 3.03 0 0 0 2.802-1.166q.237-.314.386-.679l.207-.593a1.007 1.007 0 0 1 1.351-.421c.675.353.573 1.022.351 1.622a5.02 5.02 0 0 1-2.225 2.615A5 5 0 0 1 12 17c-3.586.003-6.025-3.73-4.577-7.015a5.04 5.04 0 0 1 2.841-2.675c.177-.065.492-.179.715-.184c.818-.019 1.31.947.821 1.6c-.304.406-.865.427-1.282.664M12 4c-4.934.032-8.692 4.405-7.895 9.298a8 8 0 0 0 1.439 3.427a8.06 8.06 0 0 0 2.78 2.382c3.487 1.807 7.814.781 10.132-2.382a8 8 0 0 0 1.532-5.174c-.017-.298-.089-.599.016-.889c.243-.678 1.139-.878 1.648-.369c.31.309.31.736.333 1.148a10.1 10.1 0 0 1-.408 3.447C20.311 19.092 16.388 22 12 22C5.017 22 .162 14.97 2.653 8.437c1.274-3.339 4.333-5.805 7.869-6.329c.617-.091 2.457-.251 3.014.102c.319.203.499.579.458.955a1.01 1.01 0 0 1-.873.883c-.365.043-.753-.05-1.121-.048\"/>"
};

const goalIconKeywords = [
  [/case study|reflection/i, "study"],
  [/youtube|video|film|content|document memorable/i, "video"],
  [/fitness|strength|gym|workout|stretch/i, "workout"],
  [/portfolio|website/i, "website"],
  [/digital product|product development/i, "product"],
  [/\bbook\b|\bread\b/i, "book"],
  [/reach out|communication|spoken English|network|client acquisition/i, "message"],
  [/\bai\b|automation|vibe coding/i, "ai"],
  [/\btrip\b|travel|explore state/i, "travel"],
];

const goalCategoryIcons = {
  AI: "ai", Design: "design", Content: "video", Finance: "money",
  Experience: "travel", Business: "career", Career: "career", Learning: "book",
  Ghosh: "music", Shakha: "team", Review: "review",
};

function goalIcon(goal) {
  const match = goalIconKeywords.find(([pattern]) => pattern.test(goal.label));
  return goalIcons[match?.[1] || goalCategoryIcons[goal.cat]] || goalIcons.goal;
}

function homeCheck(t) {
  const done = !!state.done[t.id];
  return `<label class="goal routine${done ? " done" : ""}">
    <span class="goal-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"
      stroke="none">${goalIcon(t)}</svg></span>
    <span class="goaltext"><span>${esc(t.label)}</span><small class="goal-label">${esc(t.cat)}</small></span>
    <input type="checkbox" ${done ? "checked" : ""} onchange="toggle('${esc(t.id)}',this.checked)">
  </label>`;
}
function motivationCard(today) {
  const message = state.motivation || quotes[(today.getDate() - 1) % quotes.length];
  return `<div class="motivation">
    <textarea id="motivation-line" aria-label="Edit motivation line" rows="2" maxlength="220"
      onchange="saveMotivation(this)">${esc(message)}</textarea>
    <button type="button" class="motivation-refresh" aria-label="Show another motivation line"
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

const roadmap = [
  ["Main goals", ["Master AI", "Become a design engineer", "Build Ghosh Pathak and learn Turya", "Earn ₹10 lakh in 2027", "Improve fitness and fashion", "Get an internship at a large company", "Become a consistent content creator"]],
  ["New skills", [
    ["Technical", ["Explore new AI tools", "Master Claude and Codex", "Learn product development", "Build a functional digital product", "Learn sales and marketing", "Learn AI automation workflows"]],
    ["Social", ["Improve social communication", "Build an industry network", "Learn client acquisition", "Develop an entrepreneurial mindset", "Speak English confidently", "Watch movies and documentaries"]],
  ]],
  ["Personal", [
    ["Fitness", ["Go to the gym 4–5 days a week", "Improve strength", "Reach 70 kg", "Eat balanced meals", "Maintain a healthy diet", "Maintain consistent sleep"]],
    ["Fashion", ["Buy fewer, higher-quality clothes", "Buy one clothing item per month", "Try trending outfits", "Maintain a hairstyle", "Use facewash and perfume"]],
  ]],
  ["Profession", [
    ["Design", ["Learn design engineering", "Build a portfolio website", "Complete three case studies", "Launch two digital products", "Explore new AI tools weekly"]],
    ["Career", ["Get an internship at a large company", "Become a design engineer", "Improve presentation skills", "Attend design and tech conferences", "Participate in design hackathons"]],
  ]],
  ["Experiences", ["Explore four new states", "Go on a solo trip", "Read six books", "Participate in hackathons", "Become a content creator", "Try new foods and visit new places", "Document memorable moments"]],
  ["Shakha", ["Build a Ghosh Pathak", "Learn Venu and Turya", "Attend Abhyaas Varg twice a month", "Participate in Ghosh Shivir", "Increase Guru Dakshina", "Maintain regular Shakha and Sampark", "Maintain punctuality and discipline", "Take on more responsibilities", "Increase knowledge about Bharat", "Welcome one new Swayamsevak per month", "Attend Karyakarta Vikas Varg"]],
  ["Finance", [
    ["Debit", ["Earn ₹10 lakh in 2027", "Invest in SIP", "Get one or two freelance clients", "Generate passive income from YouTube", "Generate multiple income streams", "Track monthly earnings"]],
    ["Credit", ["Monitor monthly expenses", "Set a travel budget", "Invest in a SIP fund", "Set a clothing and grooming budget"]],
  ]],
];

function roadmapBranch([name, items], open = false) {
  const content = typeof items[0] === "string"
    ? '<ul>' + items.map((item) => '<li>' + esc(item) + '</li>').join("") + '</ul>'
    : '<div class="roadmap-children">' + items.map((branch) => roadmapBranch(branch, true)).join("") + '</div>';
  return `<details class="roadmap-branch"${open ? " open" : ""}>
    <summary>${esc(name)}</summary>${content}
  </details>`;
}

function yearRoadmap() {
  return `<section class="roadmap" aria-labelledby="roadmap-title">
    <div class="roadmap-heading">
      <h2 id="roadmap-title">2027 goal map</h2>
      <button class="text-link roadmap-toggle" onclick="toggleRoadmap(this)">Expand all</button>
    </div>
    <div class="roadmap-canvas">
      <div class="roadmap-root" aria-hidden="true">2027</div>
      <div class="roadmap-tree">
        ${roadmap.map((branch, index) => roadmapBranch(branch, index === 0)).join("")}
      </div>
    </div>
  </section>`;
}

function toggleRoadmap(button) {
  const branches = [...button.closest(".roadmap").querySelectorAll("details")];
  const expand = branches.some((branch) => !branch.open);
  branches.forEach((branch) => { branch.open = expand; });
  button.textContent = expand ? "Collapse all" : "Expand all";
}

document.addEventListener("toggle", (event) => {
  const map = event.target.closest?.(".roadmap");
  if (map) {
    map.querySelector(".roadmap-toggle").textContent =
      map.querySelector("details:not([open])") ? "Expand all" : "Collapse all";
  }
}, true);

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
    " goals</b></button></section>" + yearRoadmap() +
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
  const [targetIncome] = totals(() => true);
  const targetPercent = targetIncome / 10000;
  const progressLabel = targetPercent > 0 && targetPercent < .01
    ? "<0.01%" : targetPercent.toLocaleString("en-IN", { maximumFractionDigits: 2 }) + "%";
  let [i, e] = totals((entry) => entry.date.startsWith("2027-")),
    [mi, me] = totals((x) =>
      x.date.startsWith("2027-" + String(month + 1).padStart(2, "0")),
    );
  return (
    header("2027", "Expenses & income") +
    (typeof receiptNotice !== "undefined" && receiptNotice
      ? '<p class="card" role="status">' + esc(receiptNotice) + "</p>" : "") +
    '<button type="button" class="btn secondary receipt-pick" onclick="document.querySelector(\'#receipt-file\').click()">Import receipt file</button>' +
    '<div class="hero"><div class="eyebrow">2027 income target</div><div class="big">' +
    money(targetIncome) +
    '</div><div class="progress income-progress" role="progressbar" aria-label="Income target" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
    Math.min(targetPercent, 100) + '"><div class="fill' + (targetIncome > 0 ? ' has-income' : '') +
    '" style="width:' + Math.min(targetPercent, 100) + '%"></div></div>' +
    "<p>of ₹10,00,000 · " + esc(progressLabel) +
    '</p><p class="small">Based on all logged income.</p></div><section class="section"><div class="row"><h2>' +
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
let stopCloudWatch;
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
    cloudLoading = import("./firebase-backup.js?v=17").then((module) => {
      cloudBackup = module;
      module.watchAccount((account) => {
        stopCloudWatch?.();
        stopCloudWatch = undefined;
        clearTimeout(cloudTimer);
        cloudAccount = account;
        if (tab === "settings") render();
        if (account) {
          stopCloudWatch = module.watchBackup(queueCloudSync, (error) => {
            setCloudStatus("Live sync unavailable (" + error.code + "). Changes save on this device.");
          });
          queueCloudSync();
        }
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
  const sharedId = cloudBackup.plannerId(account);
  const local = JSON.stringify(state);
  const isEmpty = local === JSON.stringify(emptyState);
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
  } else if (action === "auto" && baseline && baseline.uid !== sharedId && !(isEmpty && remote !== null)) {
    setCloudStatus("This device has data from another account. Choose which copy to use in Settings.");
    return;
  } else if (action === "auto" && remote !== null && remote !== local &&
      (local === baseline?.payload || isEmpty)) {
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

  localStorage.setItem(CLOUD_KEY, JSON.stringify({ uid: sharedId, payload: synced }));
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

window.addEventListener("storage", (event) => {
  if (event.key !== KEY || !event.newValue) return;
  try {
    const next = JSON.parse(event.newValue);
    if (!Array.isArray(next?.entries)) return;
    const entriesChanged = JSON.stringify(state.entries) !== JSON.stringify(next.entries);
    state = { ...structuredClone(emptyState), ...next };
    if (entriesChanged && (tab === "finance" || tab === "home") &&
        !document.activeElement?.matches("input, select, textarea")) render();
  } catch {}
});
window.addEventListener("online", queueCloudSync);
window.addEventListener("focus", queueCloudSync);
document.addEventListener("focusout", (event) => {
  if (event.target.matches("input, select, textarea")) queueCloudSync();
});

function settings() {
  return (
    header("Personal tracker", "Settings") + cloudSettings() +
    '<div class="card"><h2>Document export</h2><p class="small spaced">Download an editable document with your goals, habits, monthly scores, learning, income, and expenses. Upload it to Google Drive and open it with Google Docs.</p><div class="row spaced document-actions"><button class="btn secondary" onclick="previewPlannerDocument()">Preview document</button><button class="btn" onclick="exportPlannerDocument(this)">Export for Google Docs</button></div><p id="document-export-status" class="small" role="status"></p></div>' +
    '<div class="card"><h2>Install on your phone</h2><p class="small spaced">iPhone: open in Safari, tap Share, then Add to Home Screen. Android: open in Chrome, tap the menu and select Add to Home screen or Install app.</p><button class="btn spaced" onclick="install()">Install app</button></div><div class="card"><h2>Backup your data</h2><p class="small spaced">Download a JSON backup or import one from another device.</p><div class="row spaced"><button class="btn" onclick="exportData()">Export JSON</button><button class="btn secondary" onclick="document.querySelector(\'#import\').click()">Import backup</button></div></div><button class="btn secondary" onclick="go(\'home\')">Back to dashboard</button>'
  );
}
function render() {
  if (document.documentElement.classList.contains("receipt-quick")) return;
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
function enableTabSwipes() {
  const app = document.querySelector("#app");
  let gesture;
  const blocked = "input, select, textarea, [contenteditable], [role=slider], .sheet-overlay";
  const options = { passive: true };

  app.addEventListener("touchstart", (event) => {
    gesture = undefined;
    if (event.touches.length !== 1 || event.target.closest(blocked) || document.querySelector("dialog[open]")) return;
    const { identifier, clientX, clientY } = event.touches[0];
    // Leave Android’s edge gestures to the phone.
    if (clientX < 24 || clientX > window.innerWidth - 24) return;
    const from = NAV_TABS.findIndex(([id]) => id === (tab === "learning" ? "habits" : tab));
    if (from >= 0) gesture = { identifier, x: clientX, y: clientY, from, tab };
  }, options);

  app.addEventListener("touchmove", (event) => {
    if (!gesture) return;
    if (event.touches.length !== 1) {
      gesture = undefined;
      return;
    }
    const { clientX, clientY } = event.touches[0];
    const dx = Math.abs(clientX - gesture.x);
    const dy = Math.abs(clientY - gesture.y);
    if (dy > 24 && dy >= dx) gesture = undefined;
  }, options);

  app.addEventListener("touchcancel", () => { gesture = undefined; }, options);
  app.addEventListener("touchend", (event) => {
    const start = gesture;
    gesture = undefined;
    if (!start || start.tab !== tab || event.touches.length) return;
    const touch = Array.from(event.changedTouches).find((point) => point.identifier === start.identifier);
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 64 || Math.abs(dx) < 1.65 * Math.abs(dy)) return;
    const direction = dx < 0 ? 1 : -1;
    const next = NAV_TABS[start.from + direction];
    if (!next) return;
    go(next[0]);
  }, options);
}
enableTabSwipes();

function openMonth(i) {
  month = i;
  showAllHome = false;
  go("calendar");
}
function toggle(id, checked) {
  const grew = checked && !state.done[id];
  state.done[id] = checked;
  save();
  render();
  if (tab === "home" && grew) {
    const planting = [...document.querySelectorAll(".garden-cluster")]
      .find((cluster) => cluster.dataset.goalId === id);
    planting?.classList.add("is-growing");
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

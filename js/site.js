const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const R = window.RESUME;

// ---------- Experience ----------
$("jobs").innerHTML = R.jobs.map((j, i) => `<details class="job" ${i ? "" : "open"}>
  <summary><strong>${esc(j.role)}</strong><span>${esc(j.org)}</span><span>${esc(j.dates)}</span></summary>
  <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></details>`).join("");
$("edu").innerHTML = R.education.map(([t, w]) => `<li>${esc(t)}<small>${esc(w)}</small></li>`).join("");
$("skills").innerHTML = R.skills.map(([t, w]) => `<dt>${esc(t)}</dt><dd>${esc(w)}</dd>`).join("");
$("certs").innerHTML = R.certificates.map((c) => `<li>${esc(c)}</li>`).join("");

// ---------- Caseload dashboard (invented data) ----------
const STAFF = { Adult: ["Rhian", "Tomos"], "Older adults": ["Anjali", "Owen"], "Young people": ["Sade", "Megan"] };
const FULL = 8;
const seedCases = () => {
  const counts = { Rhian: 10, Tomos: 6, Anjali: 7, Owen: 4, Sade: 9, Megan: 5 };
  const gaps = [-9, 2, 12, -3, 5, 19, 0, 8, -1, 26, 4, 15, 6, -5, 22, 1, 9];
  let n = 0;
  return Object.entries(STAFF).flatMap(([team, people]) => people.flatMap((who) =>
    Array.from({ length: counts[who] }, () => ({ ref: "P-" + (1040 + n * 7), team, who, days: gaps[(n++ * 5) % gaps.length] }))));
};
let cases = seedCases(), team = "", stat = "", who = "", all = false;
const STATS = [["", "All reviews"], ["late", "Overdue"], ["week", "Next 7 days"]];
const inStat = (c) => !stat || (stat === "late" ? c.days < 0 : c.days >= 0 && c.days <= 7);
const dueText = (d) => d < 0 ? `${-d} ${d === -1 ? "day" : "days"} overdue` : d === 0 ? "due today" : `due in ${d} ${d === 1 ? "day" : "days"}`;
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

function drawBoard() {
  const focus = document.activeElement?.id;
  const teamCases = cases.filter((c) => !team || c.team === team);
  const base = teamCases.filter((c) => !who || c.who === who);
  const shown = base.filter(inStat).sort((a, b) => a.days - b.days);
  $("teams").innerHTML = ["", ...Object.keys(STAFF)].map((t, i) => `<button type="button" id="t${i}" data-team="${t}" aria-pressed="${t === team}">${t || "All teams"}</button>`).join("");
  $("stat").innerHTML = STATS.map(([v, l]) => `<button type="button" id="s${v}" data-stat="${v}" aria-pressed="${v === stat}">${l}</button>`).join("");
  const late = base.filter((c) => c.days < 0).length;
  const people = Object.entries(STAFF).filter(([t]) => !team || t === team).flatMap(([, p]) => p);
  const count = (p) => teamCases.filter((c) => c.who === p).length;
  const over = people.filter((p) => count(p) > FULL && (!who || p === who));
  $("line").textContent = `${late ? plural(late, "review") + (late === 1 ? " is" : " are") + " overdue" : "No reviews are overdue"}${over.length ? `, and ${over.join(" and ")} ${over.length > 1 ? "are" : "is"} over a full caseload.` : "."}`;
  $("rows").innerHTML = shown.slice(0, all ? 99 : 5).map((c) => `<li><b>${c.ref}</b><span>${c.who}<small class="${c.days < 0 ? "od" : ""}">${dueText(c.days)}</small></span><button type="button" data-done="${c.ref}" aria-label="Mark ${c.ref} reviewed">Mark reviewed</button></li>`).join("") || "<li><span style='grid-column:1/-1'>Nothing matches this view.</span></li>";
  $("more").hidden = shown.length <= 5;
  $("more").textContent = all ? "Show fewer" : `Show all ${shown.length}`;
  $("load").innerHTML = people.map((p) => `<button type="button" id="w${p}" data-who="${p}" aria-pressed="${p === who}"><span>${p}</span><span class="track"><i class="${count(p) > FULL ? "full" : ""}" style="width:${Math.min(100, count(p) / 12 * 100)}%"></i></span><span>${count(p)}</span></button>`).join("");
  const where = [team && `team = '${team}'`, who && `clinician = '${who}'`, stat === "late" && "next_review < CURRENT_DATE", stat === "week" && "next_review BETWEEN CURRENT_DATE AND CURRENT_DATE + 7"].filter(Boolean);
  $("sql").textContent = `SELECT ref, clinician, next_review\nFROM caseload${where.length ? "\nWHERE " + where.join("\n  AND ") : ""}\nORDER BY next_review;`;
  if (focus && document.activeElement?.id !== focus) $(focus)?.focus({ preventScroll: true });
}
$("demo").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if ("team" in d) { team = d.team; who = ""; all = false; }
  else if ("stat" in d) { stat = d.stat; all = false; }
  else if ("who" in d) { who = who === d.who ? "" : d.who; all = false; }
  else if (d.done) { cases = cases.map((c) => c.ref === d.done ? { ...c, days: 28 } : c); }
  else if (b.id === "more") all = !all;
  else if (b.id === "reset") { cases = seedCases(); team = stat = who = ""; all = false; }
  drawBoard();
  if (d.done) ($("rows").querySelector("button") || $("reset")).focus({ preventScroll: true });
});
drawBoard();

// ---------- Ask ----------
const job = (i) => R.jobs[i];
const skill = (n) => R.skills.find(([t]) => t === n)[1];
const ANSWERS = [
  [/nhs|hospital|health ?care|clinical|health tech|patient|paris|mental/, () => `I was a Systems Engineer at ${job(0).org}, ${job(0).dates}. I built a dashboard for a new mental health service, 6 months ahead of the deadline. I also resolved issues on the PARIS clinical platform and wrote reports in Crystal Reports and Power BI.`, "What did you do at the NHS?"],
  [/\b(sql|data|databases?|oracle|mysql|postgres\w*|power ?bi|reports?|reporting|crystal|analy\w*|dashboards?)\b/, () => `Yes. My data tools are ${skill("Data")}. At the NHS I queried and optimized large datasets, and the dashboard on this page shows the query behind each view.`, "Have you worked with SQL and data?"],
  [/lead|led |team|manag|mentor|scrum|agile/, () => "I led a team of 10 at TEVC Concept that delivered more than 30 websites. I also led a council’s move to a new platform using agile methods, and mentored junior developers at ETH10K.", "Have you led a team?"],
  [/react|javascript|front ?end|web|html|css|eth10k|e-?commerce/, () => `JavaScript and React run through most of my work. At ETH10K I built the e-commerce platform for a multivendor marketplace, and at ${job(1).org} I built responsive web applications.`, "What have you built in React?"],
  [/\bai\b|artificial|machine learning|python/, () => "I’ve studied software engineering with a focus on artificial intelligence at Centennial College, and Python is one of the languages I use.", "Do you work with AI?"],
  [/stud|degree|educat|school|msc|universit|college|qualif/, () => `I hold an MSc in Computing and Information Systems from the University of South Wales. I’ve also completed ${R.education[1][0].replace(" coursework", "")} coursework at Centennial College.`, "What did you study?"],
  [/certif|aws|cloud|cisco|security/, () => `My certificates: ${R.certificates.join("; ")}.`],
  [/skill|tools?|languages?|stack|technolog/, () => R.skills.map(([t, w]) => `${t}: ${w}.`).join(" ")],
  [/where|located|location|based|live|canada|vancouver|surrey/, () => `I’m based in ${R.place}.`],
  [/available|availability|start|salary|rate|hire|hiring|remote|visa|permit|contact|email|phone|reach/, () => `That’s best answered directly. Email me at ${R.email} or use the form below.`],
  [/^(hi|hello|hey)\b/, () => "Hello! Ask me about my NHS work, my data skills or the teams I’ve led."],
];
const say = (t, c) => { const p = document.createElement("p"); p.className = c; p.textContent = t; $("log").append(p); $("log").scrollTop = $("log").scrollHeight; };
const answer = (q) => {
  const s = q.toLowerCase();
  const best = ANSWERS.map((a) => [(s.match(new RegExp(a[0].source, "g")) || []).length, a]).sort((a, b) => b[0] - a[0])[0];
  return best[0] ? best[1][1]() : `I haven’t prepared an answer for that one. Email me at ${R.email} and I’ll reply.`;
};
const ask = (q) => { say(q, "me"); say(answer(q), "it"); };
$("chips").innerHTML = ANSWERS.filter((a) => a[2]).map((a) => `<button type="button">${a[2]}</button>`).join("");
$("chips").onclick = (e) => { if (e.target.matches("button")) ask(e.target.textContent); };
$("askf").onsubmit = (e) => { e.preventDefault(); const q = $("q").value.trim(); if (q) { $("q").value = ""; ask(q); } };
say("Hi, what would you like to know about Merit’s work?".replace("Merit’s", "my"), "it");

// ---------- Contact form (Netlify Forms) ----------
$("cform").onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target, b = f.querySelector(".btn");
  b.disabled = true; $("cs").textContent = "Sending…";
  try {
    const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(f)).toString() });
    if (!r.ok) throw 0;
    f.reset(); $("cs").textContent = "Message sent. I’ll reply by email.";
  } catch { $("cs").textContent = `Your message didn’t send. Please email ${R.email} instead.`; }
  b.disabled = false;
};

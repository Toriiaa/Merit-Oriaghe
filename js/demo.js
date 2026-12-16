// Caseload dashboard. All of the data is invented.
{
const $ = (id) => document.getElementById(id);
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
  $("rows").innerHTML = shown.slice(0, all ? 99 : 3).map((c) => `<li><b>${c.ref}</b><span>${c.who}<small class="${c.days < 0 ? "od" : ""}">${dueText(c.days)}</small></span><button type="button" data-done="${c.ref}" aria-label="Mark ${c.ref} reviewed">Mark reviewed</button></li>`).join("") || "<li><span style='grid-column:1/-1'>Nothing matches this view.</span></li>";
  $("more").hidden = shown.length <= 3;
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
}

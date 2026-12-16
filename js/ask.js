{
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const R = window.RESUME;
const job = (i) => R.jobs[i];
const skill = (n) => R.skills.find(([t]) => t === n)[1];
const ANSWERS = [
  [/nhs|hospital|health ?care|clinical|health tech|patient|paris|mental/, () => `I was a Systems Engineer at ${job(0).org}, ${job(0).dates}. I built a dashboard for a new mental health service, 6 months ahead of the deadline. I also resolved issues on the PARIS clinical platform and wrote reports in Crystal Reports and Power BI.`, "What did you do at the NHS?"],
  [/\b(sql|data|databases?|oracle|mysql|postgres\w*|power ?bi|reports?|reporting|crystal|analy\w*|dashboards?)\b/, () => `Yes. My data tools are ${skill("Data")}. At the NHS I queried and optimized large datasets, and the dashboard on this page shows the query behind each view.`, "Have you worked with SQL and data?"],
  [/lead|led |team|manag|mentor|scrum|agile/, () => "I led a team of 10 at TEVC Concept that delivered more than 30 websites. I also led a council’s move to a new platform using agile methods, and mentored junior developers at ETH10K.", "Have you led a team?"],
  [/react|javascript|front ?end|web|html|css|eth10k|e-?commerce/, () => `JavaScript and React run through most of my work. At ETH10K I built the e-commerce platform for a multivendor marketplace, and at ${job(1).org} I built responsive web applications.`, "What have you built in React?"],
  [/\bai\b|artificial|machine learning|python/, () => "I’ve studied software engineering with a focus on artificial intelligence at Centennial College, and Python is one of the languages I use.", "Do you work with AI?"],
  [/stud|degree|educat|school|msc|universit|college|qualif/, () => `I hold an MSc in Computing and Information Systems from the University of South Wales. I’ve also completed ${R.education[2][0].replace(" coursework", "")} coursework at Centennial College, and I’m a Practical Nursing student at Stenberg College.`, "What did you study?"],
  [/certif|aws|cloud|cisco|security/, () => `My certificates: ${R.certificates.join("; ")}.`],
  [/skill|tools?|languages?|stack|technolog/, () => R.skills.map(([t, w]) => `${t}: ${w}.`).join(" ")],
  [/where|located|location|based|live|canada|vancouver|surrey/, () => `I’m based in ${R.place}.`],
  [/available|availability|start|salary|rate|hire|hiring|remote|visa|permit|contact|email|phone|reach/, () => `That’s best answered directly. Email me at ${R.email} or use the form on the home page.`],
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
}

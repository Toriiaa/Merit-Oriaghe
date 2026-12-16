{
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const R = window.RESUME;
$("jobs").innerHTML = R.jobs.map((j, i) => `<details class="job" >
  <summary><strong>${esc(j.role)}</strong><span>${esc(j.org)}</span><span>${esc(j.dates)}</span></summary>
  <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></details>`).join("");
$("edu").innerHTML = R.education.map(([t, w]) => `<li>${esc(t)}<small>${esc(w)}</small></li>`).join("");
$("skills").innerHTML = R.skills.map(([t, w]) => `<dt>${esc(t)}</dt><dd>${esc(w)}</dd>`).join("");
$("certs").innerHTML = R.certificates.map((c) => `<li>${esc(c)}</li>`).join("");
}

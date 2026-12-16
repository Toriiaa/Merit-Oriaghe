{
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const R = window.RESUME;
// Messages go to Netlify Forms.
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
}

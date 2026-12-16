// The Projects carousel. To add a project, copy one block and change the words.
// Snapshots live in img/ and are 1120 by 700. Leave link empty until the project is ready to open.
{
const PROJECTS = [
  {
    name: "Chocolat Royale",
    about: "A restaurant site with a 3D menu you can spin. New version opening soon.",
    shot: "shot-chocolat",
    link: "",
  },
  {
    name: "Caseload dashboard",
    about: "Shows a care team which reviews are due and who is overloaded.",
    shot: "shot-caseload",
    link: "demo.html",
  },
  {
    name: "Travel Core",
    about: "The front end of a flight search site.",
    shot: "shot-travel",
    link: "https://travel-core.netlify.app",
  },
  {
    name: "Loan calculator",
    about: "Works out monthly payments and total interest.",
    shot: "shot-loan",
    link: "https://loan-calculator-toriia.netlify.app",
  },
  {
    name: "Player stats",
    about: "Football statistics loaded from a data file.",
    shot: "shot-players",
    link: "https://players-test.netlify.app",
  },
];

const $ = (id) => document.getElementById(id);
$("projects").innerHTML = PROJECTS.map((p, i) => {
  const tag = p.link ? "a" : "div";
  return `<li><${tag} class="slide" ${p.link ? `href="${p.link}"` : ""}>
    <img src="img/${p.shot}.webp" width="1120" height="700" alt="${p.name} on screen" ${i > 1 ? 'loading="lazy"' : ""}>
    <b>${p.name}</b><span>${p.about}</span></${tag}></li>`;
}).join("");

const track = $("projects"), slides = [...track.children];
const left = (i) => slides[i].offsetLeft - slides[0].offsetLeft;
const ends = () => track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
const now = () => ends() ? slides.length - 1 : slides.reduce((best, _, i) => Math.abs(left(i) - track.scrollLeft) < Math.abs(left(best) - track.scrollLeft) ? i : best, 0);
const show = () => {
  $("count").textContent = `${now() + 1} of ${slides.length}`;
  $("back").disabled = track.scrollLeft < 4;
  $("next").disabled = ends();
};
const move = (n) => track.scrollTo({ left: left(Math.max(0, Math.min(slides.length - 1, now() + n))), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
$("back").onclick = () => move(-1);
$("next").onclick = () => move(1);
track.addEventListener("scroll", show, { passive: true });
addEventListener("resize", show);
show();
}

// The project cards on the home page. To add a project, copy one block and change the words.
// Snapshots live in img/ and are 1120 by 700. Leave link empty until the project is ready to open.
{
const PROJECTS = [
  {
    name: "Chocolat Royale",
    about: "3D restaurant menu, opening soon",
    shot: "shot-chocolat",
    link: "",
  },
  {
    name: "Wedding website",
    about: "Our story, gallery and RSVP",
    shot: "shot-wedding",
    link: "",
  },
  {
    name: "Caseload dashboard",
    about: "Care team workload at a glance",
    shot: "shot-caseload",
    link: "demo.html",
  },
  {
    name: "School dashboard",
    about: "Classes, deadlines and study cards",
    shot: "shot-school",
    link: "",
  },
  {
    name: "ETH10K",
    about: "Online marketplace in Nigeria",
    shot: "shot-eth10k",
    link: "",
  },
  {
    name: "Reable Health",
    about: "Website for a care provider",
    shot: "shot-reable",
    link: "",
  },
  {
    name: "Travel Core",
    about: "Flight search front end",
    shot: "shot-travel",
    link: "https://travel-core.netlify.app",
  },
  {
    name: "Loan calculator",
    about: "Monthly payments and interest",
    shot: "shot-loan",
    link: "https://loan-calculator-toriia.netlify.app",
  },
  {
    name: "Player stats",
    about: "Football numbers from a data file",
    shot: "shot-players",
    link: "https://players-test.netlify.app",
  },
  {
    name: "Hope",
    about: "Children’s charity website",
    shot: "shot-hope",
    link: "https://hope-center.netlify.app",
  },
  {
    name: "Consuloan",
    about: "Business consulting website",
    shot: "shot-consuloan",
    link: "https://consuloan.netlify.app",
  },
  {
    name: "Prantokon",
    about: "App landing page",
    shot: "shot-prantokon",
    link: "https://prantokon.netlify.app",
  },
  {
    name: "Manage",
    about: "Product landing page",
    shot: "shot-manage",
    link: "",
  },
];
const FIRST = 6; // how many show before "Show all"

const box = document.getElementById("projects"), more = document.getElementById("more");
box.innerHTML = PROJECTS.map((p, i) => {
  const tag = p.link ? "a" : "div";
  return `<li ${i >= FIRST ? "hidden" : ""}><${tag} class="card" ${p.link ? `href="${p.link}"` : ""}>
    <img src="img/${p.shot}.webp" width="1120" height="700" alt="${p.name} on screen" loading="lazy">
    <b>${p.name}</b><span>${p.about}</span></${tag}></li>`;
}).join("");
more.textContent = `Show all ${PROJECTS.length} projects`;
more.onclick = () => {
  const open = more.getAttribute("aria-expanded") !== "true";
  more.setAttribute("aria-expanded", open);
  [...box.children].forEach((li, i) => { li.hidden = !open && i >= FIRST; });
  more.textContent = open ? "Show fewer" : `Show all ${PROJECTS.length} projects`;
};
}

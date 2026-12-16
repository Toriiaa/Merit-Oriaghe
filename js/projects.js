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
    name: "Caseload dashboard",
    about: "Care team workload at a glance",
    shot: "shot-caseload",
    link: "demo.html",
  },
  {
    name: "ETH10K",
    about: "Online marketplace in Nigeria",
    shot: "shot-eth10k",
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
];

document.getElementById("projects").innerHTML = PROJECTS.map((p) => {
  const tag = p.link ? "a" : "div";
  return `<li><${tag} class="card" ${p.link ? `href="${p.link}"` : ""}>
    <img src="img/${p.shot}.webp" width="1120" height="700" alt="${p.name} on screen" loading="lazy">
    <b>${p.name}</b><span>${p.about}</span></${tag}></li>`;
}).join("");
}

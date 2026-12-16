// The Projects page. To add a project, copy one block and change the words.
{
const PROJECTS = [
  {
    name: "Loan calculator",
    about: "Works out monthly payments and total interest",
    made: "JavaScript, Bootstrap",
    link: "https://loan-calculator-toriia.netlify.app",
  },
  {
    name: "Travel Core",
    about: "Front end for a flight search site",
    made: "HTML, CSS, JavaScript",
    link: "https://travel-core.netlify.app",
  },
  {
    name: "Player stats",
    about: "Shows football player statistics from a data file",
    made: "JavaScript, JSON",
    link: "https://players-test.netlify.app",
  },
];

document.getElementById("projects").innerHTML = PROJECTS.map((p) =>
  `<li><a href="${p.link}">${p.name}</a><span>${p.about}<small>${p.made}</small></span></li>`).join("");
}

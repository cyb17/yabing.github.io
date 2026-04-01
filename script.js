const projects = [
  {
    name: "Creator Analytics Dashboard",
    summary:
      "A real-time dashboard with event tracking, cohort analysis, and exportable reports.",
    tags: ["TypeScript", "React", "PostgreSQL"],
    url: "#",
  },
  {
    name: "AI Notes Assistant",
    summary:
      "A writing assistant that structures notes, summarizes content, and manages knowledge snippets.",
    tags: ["Node.js", "LLM", "Vector Search"],
    url: "#",
  },
  {
    name: "E-commerce Rebuild",
    summary:
      "Improved conversion flow with faster pages, cleaner checkout, and resilient payment integration.",
    tags: ["Next.js", "A/B Testing", "Stripe"],
    url: "#",
  },
];

const skills = [
  "JavaScript / TypeScript",
  "React / Next.js",
  "Node.js",
  "Product Analytics",
  "API Design",
  "CI/CD",
];

const projectGrid = document.getElementById("project-grid");
const skillsList = document.getElementById("skills-list");
const year = document.getElementById("year");

if (projectGrid) {
  projectGrid.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card">
        <h3>${project.name}</h3>
        <p>${project.summary}</p>
        <a class="btn ghost" href="${project.url}" target="_blank" rel="noreferrer">Live Demo</a>
        <div class="tags">
          ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
      </article>
    `,
    )
    .join("");
}

if (skillsList) {
  skillsList.innerHTML = skills.map((skill) => `<li>${skill}</li>`).join("");
}

if (year) {
  year.textContent = String(new Date().getFullYear());
}

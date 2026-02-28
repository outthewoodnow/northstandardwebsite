const projects = [
  {
    name: "Elevate Fitness",
    summary:
      "Repositioned a local gym with a high-converting homepage, streamlined membership flow, and clearer offer stack.",
    result: "Outcome: 42% increase in online trial signups in 8 weeks."
  },
  {
    name: "Cedar Lane Dental",
    summary:
      "Built a patient acquisition funnel with service landing pages and automated consultation follow-up.",
    result: "Outcome: 31% growth in qualified booking requests."
  },
  {
    name: "Harbor Legal Group",
    summary:
      "Refined firm positioning and launched authority-focused content pages to support lead conversion.",
    result: "Outcome: 2.3x lift in contact form completions."
  },
  {
    name: "Northbound Coaching",
    summary:
      "Created a brand and messaging system with lead magnet delivery, nurture emails, and calendar booking.",
    result: "Outcome: 58% increase in weekly discovery calls."
  },
  {
    name: "Luma Interiors",
    summary:
      "Redesigned portfolio experience and inquiry flow for a premium service buyer journey.",
    result: "Outcome: Higher-value project inquiries within first quarter."
  },
  {
    name: "Atlas Construction",
    summary:
      "Implemented trust-building case study pages and service-specific local SEO landing pages.",
    result: "Outcome: 37% more inbound estimate requests."
  }
];

const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach((el) => observer.observe(el));

const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#project-modal-title");
const modalSummary = document.querySelector("#project-modal-summary");
const modalResult = document.querySelector("#project-modal-result");
const modalClose = document.querySelector("#modal-close");

function openProjectModal(projectIndex) {
  const project = projects[projectIndex];
  if (!project) {
    return;
  }

  modalTitle.textContent = project.name;
  modalSummary.textContent = project.summary;
  modalResult.textContent = project.result;
  modal.showModal();
}

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.project);
    openProjectModal(index);
  });
});

modalClose.addEventListener("click", () => modal.close());

modal.addEventListener("click", (event) => {
  const box = modal.getBoundingClientRect();
  const isClickOutside =
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom;

  if (isClickOutside) {
    modal.close();
  }
});

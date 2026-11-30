import { portfolioData } from "./data/portfolio-data.js";

const select = (selector, parent = document) => parent.querySelector(selector);
const selectAll = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function renderPortfolioContent() {
  select("[data-introduction]").textContent = portfolioData.personal.introduction;
  select("[data-email-link]").href = `mailto:${portfolioData.personal.email}`;
  select("[data-current-year]").textContent = new Date().getFullYear();
  select("[data-resume-slot]").innerHTML = portfolioData.resume.url
    ? `<a class="text-link" href="${portfolioData.resume.url}" target="_blank">${portfolioData.resume.label} <span aria-hidden="true">↗</span></a>`
    : '<p class="placeholder-note">CV placeholder: add the PDF path in portfolio-data.js.</p>';

  select("[data-quick-facts]").innerHTML = portfolioData.quickFacts
    .map(({ value, label }) => `<li><strong>${value}</strong><span>${label}</span></li>`)
    .join("");

  select("[data-about-paragraphs]").innerHTML = portfolioData.personal.about
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");

  select("[data-skills]").innerHTML = portfolioData.skills
    .map(
      ({ name, category, level, icon }, index) => `
        <article class="skill-card reveal" style="--delay: ${index * 60}ms">
          <span class="skill-card__icon" aria-hidden="true">${icon}</span>
          <div><h3>${name}</h3><p>${category}</p></div>
          <span class="skill-card__level">${level}</span>
        </article>`
    )
    .join("");

  select("[data-education]").innerHTML = portfolioData.education.map(createTimelineItem).join("");
  select("[data-experience]").innerHTML = portfolioData.experiences.map(createTimelineItem).join("");
  select("[data-projects]").innerHTML = portfolioData.projects.map(createProjectCard).join("");

  select("[data-social-links]").innerHTML = portfolioData.socialLinks
    .map(({ label, url }) => `<a href="${url}" ${url.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>${label} <span aria-hidden="true">↗</span></a>`)
    .join("");
}

function createTimelineItem(item) {
  return `
    <article class="timeline-item reveal">
      <span class="timeline-item__dot" aria-hidden="true"></span>
      <div class="timeline-item__meta"><span>${item.period}</span><span>${item.organization}</span></div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </article>`;
}

function createProjectCard(project) {
  const links = [
    project.sourceUrl ? `<a href="${project.sourceUrl}" target="_blank" rel="noreferrer">Source ↗</a>` : "",
    project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noreferrer">Live demo ↗</a>` : ""
  ].filter(Boolean).join("");

  const visual = project.image
    ? `<img src="${project.image}" alt="Illustration for ${project.title}" loading="lazy" />`
    : `<div class="project-card__placeholder"><span>+</span><p>Add project visual</p></div>`;

  return `
    <article class="project-card reveal">
      <div class="project-card__visual">${visual}<span class="project-card__number">${project.number}</span></div>
      <div class="project-card__body">
        <div class="project-card__tags">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        <h3>${project.title}</h3><p>${project.description}</p>
        ${project.placeholder ? `<p class="placeholder-note">TODO: ${project.placeholder}</p>` : ""}
        ${links ? `<div class="project-card__links">${links}</div>` : ""}
      </div>
    </article>`;
}

function setupMobileMenu() {
  const button = select("[data-menu-button]");
  const menu = select("[data-menu]");
  const closeMenu = () => {
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Open navigation");
    menu.classList.remove("is-open");
  };

  button.addEventListener("click", () => {
    const willOpen = button.getAttribute("aria-expanded") === "false";
    button.setAttribute("aria-expanded", String(willOpen));
    button.setAttribute("aria-label", willOpen ? "Close navigation" : "Open navigation");
    menu.classList.toggle("is-open", willOpen);
  });
  selectAll("a", menu).forEach((link) => link.addEventListener("click", closeMenu));
}

function setupScrollEffects() {
  const header = select("[data-header]");
  const links = selectAll(".nav__link");
  const sections = selectAll("main section[id]");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  selectAll(".reveal").forEach((element) => revealObserver.observe(element));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => link.classList.toggle("is-active", link.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: "-35% 0px -55%", threshold: 0 });
  sections.forEach((section) => sectionObserver.observe(section));

  window.addEventListener("scroll", () => header.classList.toggle("is-scrolled", window.scrollY > 24), { passive: true });
}

renderPortfolioContent();
setupMobileMenu();
setupScrollEffects();

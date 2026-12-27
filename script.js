const root = document.documentElement;
const header = document.querySelector(".site-header");
const nav = document.querySelector("#site-nav");
const menuToggle = document.querySelector("#menu-toggle");
const themeToggle = document.querySelector("#theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const year = document.querySelector("#year");
const form = document.querySelector("#contact-form");
const formError = document.querySelector("#form-error");
const filters = document.querySelectorAll(".chip");
const projects = document.querySelectorAll(".project");
const emptyState = document.querySelector("#empty-state");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll('#site-nav a[href^="#"]');

const THEME_KEY = "portfolio-theme";
const savedTheme = localStorage.getItem(THEME_KEY);
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

function applyTheme(theme) {
  const dark = theme === "dark";
  if (dark) {
    root.dataset.theme = "dark";
  } else {
    delete root.dataset.theme;
  }
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute(
    "aria-label",
    dark ? "Switch to light theme" : "Switch to dark theme"
  );
  themeMeta.setAttribute("content", dark ? "#141210" : "#f4f0e6");
}

applyTheme(savedTheme || (prefersDark ? "dark" : "light"));
root.classList.add("js");
year.textContent = String(new Date().getFullYear());

projects.forEach((project) => project.classList.add("reveal"));

themeToggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("nav-open", open);
}

menuToggle.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach((chip) => {
      const active = chip === button;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });

    let visible = 0;
    projects.forEach((project) => {
      const show = filter === "all" || project.dataset.tags.split(" ").includes(filter);
      project.hidden = !show;
      if (show) visible += 1;
    });
    emptyState.hidden = visible > 0;
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!name || !email || !message || !form.reportValidity()) {
    formError.hidden = false;
    formError.textContent = "Add your name, a valid email, and a short message.";
    return;
  }

  formError.hidden = true;
  const subject = encodeURIComponent(`Portfolio note from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
  window.location.href = `mailto:umairghouri772@gmail.com?subject=${subject}&body=${body}`;
  form.reset();
});

function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);

  const marker = window.scrollY + header.offsetHeight + 24;
  let current = "";
  sections.forEach((section) => {
    if (section.offsetTop <= marker) current = section.id;
  });

  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${current}`;
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

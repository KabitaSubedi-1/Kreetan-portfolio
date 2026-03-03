// ===== Helpers
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== Set year
$("#year").textContent = new Date().getFullYear();

// ===== Mobile menu
const navToggle = $("#navToggle");
const navLinks = $("#navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close menu after clicking a link (mobile)
$$(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ===== Active nav link on scroll
const sections = ["#home", "#about", "#skills", "#projects", "#contact"].map((id) => $(id));

const setActiveLink = () => {
  const y = window.scrollY + 120; // offset for sticky header

  let currentId = "#home";
  for (const sec of sections) {
    if (sec.offsetTop <= y) currentId = `#${sec.id}`;
  }

  $$(".nav-link").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === currentId);
  });
};

window.addEventListener("scroll", setActiveLink);
setActiveLink();

// ===== Project filter
const chips = $$(".chip");
const projectCards = $$(".project");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    const filter = chip.dataset.filter; // all, web, java
    projectCards.forEach((card) => {
      const type = card.dataset.type;
      const show = filter === "all" || type === filter;
      card.style.display = show ? "block" : "none";
    });
  });
});

// ===== Contact form (demo)
const contactForm = $("#contactForm");
const formMsg = $("#formMsg");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = contactForm.elements["name"].value.trim();
  formMsg.textContent = `Thanks, ${name || "friend"}! Your message was sent (demo). ✅`;
  contactForm.reset();
});

// ===== Theme (dark/light) + save to localStorage
const themeBtn = $("#themeBtn");
const THEME_KEY = "portfolio_theme";

function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light", isLight);
  themeBtn.textContent = isLight ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
applyTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const now = document.body.classList.contains("light") ? "dark" : "light";
  localStorage.setItem(THEME_KEY, now);
  applyTheme(now);
});
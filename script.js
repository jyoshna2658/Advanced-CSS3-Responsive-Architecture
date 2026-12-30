// Theme toggle: switches data-theme on <html>; the CSS variables do the rest
const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
}

setTheme(root.dataset.theme);

themeToggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
});


// Mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});


// Hero tiles: give each tile a new --turn value and CSS animates the rotation
document.querySelector(".shuffle").addEventListener("click", () => {
  document.querySelectorAll(".tile").forEach((tile) => {
    const current = Number(tile.style.getPropertyValue("--turn")) || 0;
    const quarterTurns = 1 + Math.floor(Math.random() * 3);
    tile.style.setProperty("--turn", current + quarterTurns);
  });
});


// Contact form: opens the visitor's email app with the message filled in
const form = document.querySelector(".contact-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
  const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
  form.querySelector(".form-status").textContent = "Opening your email app. Press send there to finish.";
  window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
});


// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".toggle");
const nav = document.getElementById("navlinks");

function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

toggle.hidden = false;
nav.classList.add("enhanced");
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") === "false"));

nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !nav.classList.contains("open")) return;
  setMenu(false);

  const target = link.hash && link.origin === location.origin
    ? document.getElementById(link.hash.slice(1))
    : null;
  if (target) {
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  } else {
    toggle.focus();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

matchMedia("(min-width: 861px)").addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

document.getElementById("year").textContent = new Date().getFullYear();

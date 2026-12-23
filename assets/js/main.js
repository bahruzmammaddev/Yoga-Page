const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute(
    "class",
    isOpen ? "ri-close-line" : "ri-menu-4-line",
  );
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-4-line");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-4-line");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");
  }
});
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};
ScrollReveal().reveal(".hero-image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".hero-content h2", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".hero-content h1", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".hero-content p", {
  ...scrollRevealOption,
  delay: 1500,
});
ScrollReveal().reveal(".hero-btn", { ...scrollRevealOption, delay: 2000 });
ScrollReveal().reveal(".socials li", {
  ...scrollRevealOption,
  delay: 2500,
  interval: 500,
});

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    navbar.style.background = "#111";
  } else {
    navbar.style.background = "transparent";
  }
});

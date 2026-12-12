const menuToggle = document.querySelector("#menu-toggle");
const menuClose = document.querySelector("#menu-close");
const logo = document.querySelector("#logo");
const mobileMenu = document.querySelector("#mobile-menu");

function openMenu() {
  mobileMenu.classList.remove("hidden");

  logo.classList.add("relative", "-ml-[34px]", "top-[18px]", "w-[120px]");
}

function closeMenu() {
  mobileMenu.classList.add("hidden");

  logo.classList.remove("relative", "-ml-[34px]", "top-[18px]", "w-[120px]");
}

menuToggle.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);

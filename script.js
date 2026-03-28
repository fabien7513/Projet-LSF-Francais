const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (!siteNav || !navToggle) return;
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const profilCards = document.querySelectorAll(".profil-card");

profilCards.forEach((card) => {
  const photoButton = card.querySelector(".profil-photo-button");
  const moreButton = card.querySelector(".profil-more");

  const toggleCard = () => {
    const isOpen = card.classList.contains("is-open");

    if (isOpen) {
      card.classList.remove("is-open");
      if (photoButton) photoButton.setAttribute("aria-expanded", "false");
      if (moreButton) moreButton.textContent = "Lire plus";
    } else {
      card.classList.add("is-open");
      if (photoButton) photoButton.setAttribute("aria-expanded", "true");
      if (moreButton) moreButton.textContent = "Lire moins";
    }
  };

  if (photoButton) {
    photoButton.addEventListener("click", toggleCard);
  }

  if (moreButton) {
    moreButton.addEventListener("click", toggleCard);
  }
});
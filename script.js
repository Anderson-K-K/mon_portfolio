const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const filters = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

menuToggle.addEventListener("click", () => {
  const isOpen = navbar.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;

    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const shouldShow = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".service-card, .project-card, .timeline li").forEach((element) => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

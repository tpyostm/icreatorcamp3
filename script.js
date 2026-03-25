const revealElements = [...document.querySelectorAll(".reveal")];

revealElements.forEach((element, index) => {
  element.classList.add(`reveal-delay-${Math.min(index % 4, 3)}`);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -10% 0px",
  },
);

revealElements.forEach((element) => observer.observe(element));

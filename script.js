const filterButtons = [...document.querySelectorAll("[data-filter]")];
const projectCards = [...document.querySelectorAll("[data-tags]")];
const copyButtons = [...document.querySelectorAll("[data-copy]")];
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    projectCards.forEach((card) => {
      const tags = card.dataset.tags.split(" ");
      card.classList.toggle("is-hidden", filter !== "all" && !tags.includes(filter));
    });
  });
});

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    const originalLabel = button.getAttribute("aria-label");

    try {
      await navigator.clipboard.writeText(value);
      button.setAttribute("aria-label", "Copied");
      button.classList.add("is-copied");
      window.setTimeout(() => {
        button.setAttribute("aria-label", originalLabel);
        button.classList.remove("is-copied");
      }, 1600);
    } catch {
      window.location.href = `mailto:${value}`;
    }
  });
});

const navObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) {
      return;
    }

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  {
    rootMargin: "-25% 0px -62% 0px",
    threshold: [0.08, 0.2, 0.4],
  }
);

sections.forEach((section) => navObserver.observe(section));

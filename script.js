const filterButtons = [...document.querySelectorAll("[data-filter]")];
const projectCards = [...document.querySelectorAll("[data-tags]")];
const copyButtons = [...document.querySelectorAll("[data-copy]")];
const navLinks = [...document.querySelectorAll(".site-nav a")];
const header = document.querySelector("[data-header]");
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

const headerOffset = () => (header?.offsetHeight || 0) + 18;

const setActiveNav = (id) => {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

const scrollToTarget = (target) => {
  const top = Math.max(0, target.offsetTop - headerOffset());
  const scrollRoot = document.scrollingElement || document.documentElement;

  scrollRoot.scrollTop = top;
  document.documentElement.scrollTop = top;
  document.body.scrollTop = top;
};

document
  .querySelectorAll('.brand[href^="#"], .site-nav a[href^="#"], .hero-actions a[href^="#"], .site-footer a[href^="#"]')
  .forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const target = document.querySelector(anchor.getAttribute("href"));

      if (!target) {
        return;
      }

      event.preventDefault();
      scrollToTarget(target);
      setActiveNav(target.id);
      history.pushState(null, "", `#${target.id}`);
    });
  });

const scrollToHashTarget = () => {
  if (!window.location.hash) {
    return;
  }

  const target = document.querySelector(window.location.hash);

  if (target) {
    scrollToTarget(target);
    setActiveNav(target.id);
  }
};

let navTicking = false;

const updateActiveFromScroll = () => {
  const offset = headerOffset();
  const current = sections.reduce((active, section) => {
    return section.getBoundingClientRect().top <= offset ? section : active;
  }, null);

  if (current) {
    setActiveNav(current.id);
  } else {
    setActiveNav(null);
  }

  navTicking = false;
};

window.addEventListener("scroll", () => {
  if (!navTicking) {
    window.requestAnimationFrame(updateActiveFromScroll);
    navTicking = true;
  }
});

updateActiveFromScroll();
window.addEventListener("hashchange", scrollToHashTarget);
window.addEventListener("load", () => window.requestAnimationFrame(scrollToHashTarget));

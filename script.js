const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
const sections = Array.from(document.querySelectorAll("main section[id]"));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Header state + active nav link */

let ticking = false;

function updateOnScroll() {
  header.classList.toggle("scrolled", window.scrollY > 8);

  const marker = window.scrollY + 130;
  let currentId = "";

  for (const section of sections) {
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (top <= marker) currentId = section.id;
  }

  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
    currentId = "contact";
  }

  for (const link of navLinks) {
    const isActive = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  ticking = false;
}

function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(updateOnScroll);
    ticking = true;
  }
}

window.addEventListener("scroll", onScroll, { passive: true });
updateOnScroll();

/* Mobile navigation */

function closeNav() {
  nav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("open", !isOpen);
  });

  navLinks.forEach((link) => link.addEventListener("click", closeNav));

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("open")) return;
    if (!nav.contains(event.target) && !navToggle.contains(event.target)) {
      closeNav();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });
}

/* Back to top: works even when the URL already ends in #top */

const topLink = document.querySelector('a[href="#top"]');

if (topLink) {
  topLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    if (window.history.replaceState) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  });
}

/* Reveal on scroll */

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    element.classList.add("will-reveal");
    observer.observe(element);
  });
}

/* Copy email */

const copyButton = document.querySelector("[data-copy]");

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const original = copyButton.textContent;
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      copyButton.textContent = "Copied ✓";
    } catch {
      copyButton.textContent = "Copy failed";
    }
    window.setTimeout(() => {
      copyButton.textContent = original;
    }, 1800);
  });
}

/* Footer year */

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

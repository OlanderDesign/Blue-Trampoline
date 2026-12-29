AOS.init({
  duration: 700,
  once: true,
  offset: 40
});

const navbar = document.querySelector(".navbar-blur");
const navbarCollapse = document.getElementById("mainNav");

function updateNavbar() {
  if (!navbar) return;

  const menuOpen =
    navbarCollapse &&
    navbarCollapse.classList.contains("show");

  navbar.classList.toggle(
    "navbar-scrolled",
    window.scrollY > 20 || menuOpen
  );
}

window.addEventListener("scroll", updateNavbar, {
  passive: true
});

window.addEventListener("load", updateNavbar);

if (navbarCollapse) {
  navbarCollapse.addEventListener("show.bs.collapse", () => {
    navbar.classList.add("navbar-scrolled");
  });

  navbarCollapse.addEventListener("hidden.bs.collapse", () => {
    updateNavbar();
  });
}

const casesCarousel = document.getElementById("casesCarousel");
const casesToggle = document.getElementById("casesCarouselToggle");

if (casesCarousel) {
  fetch("/cases/")
    .then(response => {
      if (!response.ok) throw new Error("Cases could not be loaded");
      return response.text();
    })
    .then(html => {

      const page = new DOMParser().parseFromString(html, "text/html");
      const cards = Array.from(page.querySelectorAll("a.insight-card"));

      casesCarousel.replaceChildren(...cards);

      if (cards.length < 2) return;

      // Kopier kortene, så hjulet kan fortsætte rundt.

      for (let i = 0; i < Math.ceil(3 / cards.length); i++) {
        cards.forEach(card => {
          const clone = card.cloneNode(true);
          clone.setAttribute("aria-hidden", "true");
          clone.tabIndex = -1;
          casesCarousel.append(clone);
        });
      }

      let playing = !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Start og pause.

      function updateToggle() {
        casesToggle.setAttribute(
          "aria-label",
          playing ? "Sæt casehjulet på pause" : "Start casehjulet"
        );

        casesToggle.innerHTML = playing
          ? '<i class="bi bi-pause-fill" aria-hidden="true"></i>'
          : '<i class="bi bi-play-fill" aria-hidden="true"></i>';
      }

      if (casesToggle) {
        casesToggle.hidden = false;
        updateToggle();

        casesToggle.addEventListener("click", () => {
          playing = !playing;
          updateToggle();
        });
      }

      // Skift automatisk hvert femte sekund.

      setInterval(() => {

        if (!playing ||
            document.hidden ||
            casesCarousel.matches(":hover") ||
            casesCarousel.contains(document.activeElement)) return;

        const step =
          cards[1].getBoundingClientRect().left -
          cards[0].getBoundingClientRect().left;

        if (step <= 0) return;

        const current = Math.max(
          0,
          Math.round(casesCarousel.scrollLeft / step)
        );

        const index = current % cards.length;

        if (current >= cards.length) {
          casesCarousel.scrollTo({
            left: index * step,
            behavior: "auto"
          });
        }

        requestAnimationFrame(() => {
          casesCarousel.scrollTo({
            left: (index + 1) * step,
            behavior: "smooth"
          });
        });

      }, 5000);

    })
    .catch(error => console.error("Error loading homepage cases:", error));
}
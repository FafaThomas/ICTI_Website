// Keep the footer copyright year current
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Client logos marquee
const marquee = document.getElementById("client-marquee");
const marqueeToggle = document.getElementById("marquee-toggle");

if (marquee && marqueeToggle) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const toggleLabel = marqueeToggle.querySelector(".marquee-toggle-label");

  // The logos keep moving, so visitors get a way to stop them (hover also pauses them)
  function setPaused(paused) {
    marquee.classList.toggle("is-paused", paused);
    toggleLabel.textContent = paused ? "Play logos" : "Pause logos";
  }

  marqueeToggle.addEventListener("click", () => {
    setPaused(!marquee.classList.contains("is-paused"));
  });

  // With reduced motion the logos sit still in rows (see the CSS), so there is
  // nothing to pause and the button stays hidden
  function syncMotion() {
    marqueeToggle.hidden = reduceMotion.matches;
  }
  reduceMotion.addEventListener("change", syncMotion);
  syncMotion();

  if ("IntersectionObserver" in window) {
    // The loop stops while the row is off screen
    new IntersectionObserver(([entry]) => {
      marquee.classList.toggle("is-offscreen", !entry.isIntersecting);
    }).observe(marquee);

    // Every logo loads once the row is near, so none appears blank as it slides in
    const loader = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        loader.disconnect();
        marquee.querySelectorAll("img").forEach((img) => {
          img.loading = "eager";
        });
      }
    }, { rootMargin: "600px 0px" });
    loader.observe(marquee);
  }
}

// About on phones: the story after its first paragraph folds behind a button.
// The text stays in the page (and is all there on wider screens); the company
// record and the partner register beside it carry the same facts at a glance.
const aboutText = document.querySelector(".about_text");
if (aboutText && aboutText.children.length > 1) {
  const phone = window.matchMedia("(max-width: 600px)");
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "about-toggle";
  toggle.setAttribute("aria-controls", "about-story");
  aboutText.id = aboutText.id || "about-story";
  aboutText.after(toggle);
  const setOpen = (open) => {
    aboutText.classList.toggle("is-collapsed", !open && phone.matches);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Show less" : "Read the full company story";
  };
  let open = false;
  toggle.addEventListener("click", () => { open = !open; setOpen(open); if (!open) { aboutText.scrollIntoView({ block: "start" }); } });
  phone.addEventListener("change", () => setOpen(open));
  setOpen(open);
}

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

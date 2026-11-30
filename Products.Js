document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector(".slider-container");
  const cards = [...document.querySelectorAll(".card")];
  const prevButton = document.querySelector(".slider-prev");
  const nextButton = document.querySelector(".slider-next");
  const position = document.getElementById("slider-position");
  const contactSection = document.getElementById("contact");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const clean = (text) => text.trim().replace(/\s+/g, " ");

  // Every Inquire link inside a popup names its product for screen readers,
  // so the links list reads "Inquire about Modicon PAC", not thirty times "Inquire".
  document.querySelectorAll(".Expanded .Product-Item-Card").forEach((item) => {
    const link = item.querySelector(".ProdInqBtn");
    const name = item.querySelector("h4");
    if (link && name) {
      const hidden = document.createElement("span");
      hidden.className = "visually-hidden";
      hidden.textContent = " about " + clean(name.textContent);
      link.append(hidden);
    }
  });

  // Each card says how many products its popup holds. The count is read from the popup
  // itself, so it can't drift from the content, and the card's button points at the line
  // so screen readers hear it with the family name.
  const chevron = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 6l6 6-6 6"/></svg>';
  cards.forEach((card, index) => {
    const count = card.querySelectorAll(".Expanded .Product-Item-Card").length;
    const face = card.querySelector(".Non-Expanded");
    const opener = card.querySelector(".card-open");
    if (!count || !face) {
      return;
    }
    const cue = document.createElement("p");
    cue.className = "card-cue";
    cue.id = "card-cue-" + (index + 1);
    cue.innerHTML = "View " + count + (count === 1 ? " product " : " products ") + chevron;
    face.append(cue);
    if (opener) {
      opener.setAttribute("aria-describedby", cue.id);
    }
  });

  // Spec-sheet card faces: each card names its brand line (from the popup's partner logo)
  // and lists its product lines (from the popup's item names), up to four, then "+N more".
  // The family summary moves to the top of the popup. Nothing here is new content: it is
  // read from the popup each card already holds.
  const linesShown = window.matchMedia("(max-width: 600px)").matches ? 3 : 4;
  cards.forEach((card) => {
    const face = card.querySelector(".Non-Expanded");
    const title = face && face.querySelector("h3");
    const summary = face && face.querySelector(":scope > p:not(.card-cue)");
    const names = [...card.querySelectorAll(".Expanded .Product-Item-Card h4")].map((h) => clean(h.textContent));
    if (!face || !title || !names.length) {
      return;
    }
    if (summary) {
      summary.classList.add("card-summary");
    }
    const logo = card.querySelector(".Expanded .Expanded-Logo");
    if (logo && logo.alt) {
      const brand = document.createElement("p");
      brand.className = "card-brand";
      brand.textContent = logo.alt;
      title.after(brand);
    }
    const list = document.createElement("ul");
    list.className = "card-lines";
    const cap = names.length > linesShown + 1 ? linesShown : names.length;
    names.slice(0, cap).forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      list.append(li);
    });
    if (names.length > cap) {
      const more = document.createElement("li");
      more.className = "card-lines-more";
      more.textContent = "+" + (names.length - cap) + " more";
      list.append(more);
    }
    (summary || title).after(list);
  });

  // Carousel: the row scrolls natively (swipe, trackpad, Tab), and the arrows step it
  // one card at a time. An arrow at the end of the row dims but keeps focus, so a
  // keyboard user pressing it is not dropped back to the top of the page.
  function cardStep() {
    return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : slider.clientWidth;
  }

  function updateArrows() {
    const atStart = slider.scrollLeft <= 2;
    const atEnd = slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 2;
    prevButton.setAttribute("aria-disabled", String(atStart));
    nextButton.setAttribute("aria-disabled", String(atEnd));
    // Plain metadata under the row: "1–4 of 7" on wide screens, "1 of 7 · Family" on phones
    if (position && cards.length) {
      const stepSize = cardStep() || 1;
      const first = Math.min(cards.length, Math.round(slider.scrollLeft / stepSize) + 1);
      const perView = Math.max(1, Math.floor((slider.clientWidth + 20) / stepSize));
      const last = Math.min(cards.length, first + perView - 1);
      if (first === last) {
        const name = cards[first - 1].querySelector(".card-open");
        position.textContent = first + " of " + cards.length + (name ? " \u00b7 " + clean(name.textContent) : "");
      } else {
        position.textContent = first + "\u2013" + last + " of " + cards.length + " product families";
      }
    }
  }

  function step(direction, button) {
    if (button.getAttribute("aria-disabled") === "true") {
      return;
    }
    slider.scrollBy({ left: direction * cardStep(), behavior: reducedMotion.matches ? "auto" : "smooth" });
  }

  if (slider && prevButton && nextButton) {
    prevButton.addEventListener("click", () => step(-1, prevButton));
    nextButton.addEventListener("click", () => step(1, nextButton));
    slider.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    updateArrows();
  }

  // Product details open in a modal <dialog>: the browser keeps keyboard focus
  // inside it, Escape closes it, and the rest of the page is inert while it is open.
  function openCard(card) {
    const opener = card.querySelector(".card-open");
    const content = card.querySelector(".Expanded").cloneNode(true);
    const closeButton = content.querySelector(".ExBackLogo");
    const title = content.querySelector(".Expanded-Title");
    let goToContact = false;

    const dialog = document.createElement("dialog");
    dialog.className = "expanded-card";
    if (title) {
      title.id = "product-dialog-title";
      dialog.setAttribute("aria-labelledby", title.id);
    }

    // The family summary, hidden on the spec-sheet card face, opens the popup
    const summaryText = card.querySelector(".card-summary");
    if (summaryText && title) {
      const intro = document.createElement("p");
      intro.className = "Expanded-Intro";
      intro.textContent = clean(summaryText.textContent);
      title.closest(".Expanded-Header").after(intro);
    }

    // The close button sits outside the scrolling area so it is always visible
    if (closeButton) {
      dialog.appendChild(closeButton);
    }

    const scrollArea = document.createElement("div");
    scrollArea.className = "expanded-card-scroll";
    scrollArea.appendChild(content);
    dialog.appendChild(scrollArea);

    document.body.appendChild(dialog);
    document.documentElement.classList.add("dialog-open");
    dialog.showModal();
    if (closeButton) {
      closeButton.focus();
    }

    // Closing plays a short exit, then closes for real. Without motion it closes at once.
    function requestClose() {
      if (!dialog.open || dialog.classList.contains("is-closing")) {
        return;
      }
      if (reducedMotion.matches) {
        dialog.close();
        return;
      }
      dialog.classList.add("is-closing");
      // Only the dialog's own exit counts: the ::backdrop fade also reports animationend
      // on the dialog element
      dialog.addEventListener("animationend", function done(event) {
        if (event.target === dialog && !event.pseudoElement) {
          dialog.removeEventListener("animationend", done);
          dialog.close();
        }
      });
      // Safety net if the animation never reports its end
      setTimeout(() => dialog.open && dialog.close(), 400);
    }

    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      requestClose();
    });

    dialog.addEventListener("click", (event) => {
      const target = event.target;
      const inquire = target.closest(".ProdInqBtn");

      if (target.closest(".ExBackLogo")) {
        requestClose();
      } else if (inquire) {
        event.preventDefault();
        const item = inquire.closest(".Product-Item-Card");
        const name = item && item.querySelector("h4");
        if (name) {
          document.dispatchEvent(new CustomEvent("icti:inquire", { detail: { topic: clean(name.textContent) } }));
        }
        goToContact = true;
        requestClose();
      } else if (target === dialog) {
        // A click on the dimmed backdrop lands on the dialog itself, outside its box
        const box = dialog.getBoundingClientRect();
        const inside = event.clientX >= box.left && event.clientX <= box.right &&
          event.clientY >= box.top && event.clientY <= box.bottom;
        if (!inside) {
          requestClose();
        }
      }
    });

    dialog.addEventListener("close", () => {
      dialog.remove();
      document.documentElement.classList.remove("dialog-open");

      if (goToContact) {
        // Send focus where the visitor was sent, so the next Tab continues there
        contactSection.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
        const heading = contactSection.querySelector("h2");
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      } else if (opener) {
        opener.focus({ preventScroll: true });
      }
    });
  }

  // The popup images are lazy, so nothing downloads until a popup opens. When a visitor
  // points at, focuses or touches a card, its family's images start loading early so
  // the popup is usually ready by the time it opens.
  function warmUp(card) {
    if (card.dataset.warm) {
      return;
    }
    card.dataset.warm = "1";
    card.querySelectorAll(".Expanded img").forEach((img) => {
      const preload = new Image();
      preload.decoding = "async";
      preload.src = img.currentSrc || img.src;
    });
  }

  // The title inside each card is a real <button>; its hit area covers the whole
  // card, so a click anywhere on the card, Enter or Space all land here.
  cards.forEach((card) => {
    card.addEventListener("click", () => openCard(card));
    ["pointerenter", "focusin", "touchstart"].forEach((type) => {
      card.addEventListener(type, () => warmUp(card), { once: true, passive: true });
    });
  });
});

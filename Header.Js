 // Hamburger menu
 const hamburgerBtn = document.querySelector(".hamburger-btn");
 const navContainer = document.querySelector(".nav-container");
 const menuContainer = document.querySelector(".menu-container");
 const navbar = document.querySelector(".navbar");

 // Below 1024px the menu sits behind the hamburger and covers the whole screen when open
 const phoneLayout = window.matchMedia("(max-width: 1023px)");

 // While the full-screen phone menu is open, everything behind it is made inert,
 // so Tab and screen readers stay inside the menu (main and footer load later in
 // the page, so they are looked up each time rather than once here).
 function syncInert() {
   const trapped = navContainer.classList.contains("open") && phoneLayout.matches;
   document.querySelectorAll("main, footer, .dhero, .DownLink, .skip-link").forEach((part) => {
     part.inert = trapped;
   });
 }

 function setMenuOpen(open) {
   navContainer.classList.toggle("open", open);
   hamburgerBtn.classList.toggle("active", open);
   hamburgerBtn.setAttribute("aria-expanded", String(open));
   // On phones the menu covers the screen; this stops the page scrolling behind it
   document.documentElement.classList.toggle("menu-open", open);
   syncInert();
 }

 hamburgerBtn.addEventListener("click", () => {
   setMenuOpen(!navContainer.classList.contains("open"));
 });

 // Close the menu after a section is picked
 document.querySelectorAll(".nav-links a").forEach((link) => {
   link.addEventListener("click", () => setMenuOpen(false));
 });

 // Close the full-screen phone menu when tapping its empty background
 menuContainer.addEventListener("click", (event) => {
   if (event.target === menuContainer) {
     setMenuOpen(false);
   }
 });

 document.addEventListener("keydown", (event) => {
   if (event.key === "Escape" && navContainer.classList.contains("open")) {
     const focusWasInMenu = menuContainer.contains(document.activeElement);
     setMenuOpen(false);
     if (focusWasInMenu) {
       hamburgerBtn.focus();
     }
   }
 });

 // Rotating a phone or resizing the window can cross the breakpoint while the menu is open
 phoneLayout.addEventListener("change", syncInert);

  // Give the navbar a solid background once the page is scrolled
  function updateNavbar() {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", updateNavbar, { passive: true });
  updateNavbar();

  // The photo slideshow and its progress bars loop forever; pause them while the
  // header is scrolled out of view so they cost nothing there
  if ("IntersectionObserver" in window) {
    const header = document.querySelector(".header");
    // The top 60px are ignored: that strip sits under the fixed (scrolled) navbar
    new IntersectionObserver(([entry]) => {
      header.classList.toggle("is-offscreen", !entry.isIntersecting);
    }, { rootMargin: "-60px 0px 0px 0px" }).observe(header);
  }


  // CompanyLogo Click
  const CompanyLogo = document.querySelector(".CompanyLogo");

  CompanyLogo.addEventListener("click", ()=> {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
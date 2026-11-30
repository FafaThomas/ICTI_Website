# Functionality inventory: iControlTech Inc. website

**Phase 1, 30 November 2026.** Every feature, integration and link on the page, how it is built, and its condition. Verified by driving the repository version in headless Chrome at desktop (1440×900) and phone (390×844, touch) sizes, plus reading the code. See [DISCOVERY_AUDIT.md](DISCOVERY_AUDIT.md) for context.

**Condition key:** Working · Fragile (works, but breaks easily or depends on something unverified) · Off (deliberately disabled) · Missing.

## 1. Feature list

| ID | Feature | Where | How it works | Condition |
|---|---|---|---|---|
| F-01 | **Deployment** | — | No deployment files; the live site runs commit `44bdaa1` (March 2024), not this repository's code | **Fragile / out of date** |
| F-02 | Skip link | `Index.html`, CSS | "Skip to main content" appears on the first Tab, jumps to `<main>` | Working |
| F-03 | Navigation bar | `Header.Js`, CSS | Fixed bar. Desktop (≥1024px): inline links Products, Services, About Us, Partners, Clients and an outlined Contact. Below 1024px: hamburger opens a full-screen menu with a call link; the page behind is made inert, Escape and background tap close it. Gets a frosted grey background after 40px of scroll | Working |
| F-04 | Hero slideshow | CSS animation, `Header.Js` | 7 photos crossfade on a 42s loop; stops while the header is off screen; holds photo 1 under reduced motion | Working |
| F-05 | Product carousel | `Products.Js`, CSS | Native horizontal scroll with snap; arrow buttons step one card and dim at the ends (`aria-disabled`); 4/3/2/1 cards per view by width | Working |
| F-06 | Product popups | `Products.Js` | Clicking a card (its title is a real `<button>`) clones the hidden `.Expanded` template into a native modal `<dialog>`. Focus moves to Close; Escape, backdrop click and Close all close it; focus returns to the card. Popup images start downloading when a card is pointed at or focused | Working |
| F-07 | Inquire → Contact | `Products.Js`, `ContactForm.Js` | Any Inquire (service card or popup item) sets an "Asking about …" chip in Contact, pre-fills the email subject and body, scrolls to Contact and moves focus there. Inquire is visible on hover/focus with a mouse, always on touch | Working |
| F-08 | **Contact form** | `Index.html`, `ContactForm.Js`, `Email.php` | Switched off (`data-form="off"`). Visitors see "Email about a new project" and "Email for support on an existing system" (mailto links) and phone links. When switched on: labelled fields, client-side validation with inline errors, a status line, a honeypot field, `fetch` to `Email.php` with an HTML fallback | **Off** (untested on a server) |
| F-09 | Email handler | `Email.php` | POST only; same-origin check; honeypot; validates name, email, category, message length; strips line breaks from header values; one message per 60 s per IP (temp-file stamp); sends with PHP `mail()` From a fixed company address with the visitor as Reply-To; settings from a file outside the web root | **Fragile:** never run on the real host; `mail()` delivery depends on the host's mail setup and SPF/DKIM |
| F-10 | Phone links | `Index.html` | `tel:+637270019284` (telephone) and `tel:+639177912660` (mobile), in the menu, Contact and call line | **Fragile:** the telephone number's digit pattern is unusual; unconfirmed |
| F-11 | Google Maps | `map.js` | A "Open our location in Google Maps" link shows first; the Maps API loads only when the map comes within 600px of the screen; the link returns if Google rejects the key | Working; **key restriction unknown** |
| F-12 | Map marker | `map.js` | Fixed coordinates 14.62269, 121.09888 | **Unverified** against 228 Chestnut St. |
| F-13 | Client marquee | `IndexPage.Js`, CSS | Two copies of the 26 logos scroll on a 70s loop; pauses on hover, off screen and with a Pause/Play button; under reduced motion it stops and wraps into rows; all logos load together when the row nears | Working |
| F-14 | Footer | `Index.html`, `IndexPage.Js` | Facebook, LinkedIn (new tab, announced to screen readers), Staff webmail; copyright year set by script | Working |
| F-15 | Search and sharing metadata | `<head>` | Title "IControlTech Inc." only. No meta description, Open Graph/Twitter tags, structured data (Organization/LocalBusiness), canonical URL, `robots.txt` or `sitemap.xml` | **Missing** |
| F-16 | Error pages, host config | — | No 404 page, no caching or security headers, no HTTPS redirect configuration in the repository | **Missing** (may exist on the host) |
| F-17 | Logo link | `Index.html` | Links to `#header` (back to top) | Working |

## 2. External links

| Link | Opens | Condition |
|---|---|---|
| https://www.facebook.com/icontroltech.admin | New tab | Present; not checked for activity |
| https://www.linkedin.com/company/icontroltechinc/ | New tab | Present; not checked for activity |
| https://webmail.icontroltech.com | Same tab | Staff only |
| https://www.google.com/maps/search/?api=1&query=228 Chestnut St., San Roque, Marikina City | New tab | Map fallback |
| `mailto:support@icontroltech.com` (3 variants with subjects) | Mail app | Working; depends on the visitor having a mail app |

## 3. JavaScript dependencies

None. All scripts are plain JavaScript loaded with ordinary `<script>` tags at the points where their markup exists. The only third-party code is the Google Maps API, loaded on demand. (The live site still loads jQuery 3.6.0 from a CDN without using it.)

Browser features relied on: `<dialog>` with `showModal()`, `inert`, `IntersectionObserver`, CSS `:has()`, `scroll-snap`, `matchMedia`. All are supported by current Chrome, Edge, Safari and Firefox; older browsers (Safari before 15.4) would lose the popup.

## 4. Issues

| ID | Description | Current implementation | Recommended improvement | Priority | Potential impact |
|---|---|---|---|---|---|
| F-01 | The live site is 2024 code | Unknown manual deployment | Document the host and deploy process; deploy the repository version after the company reviews it; merge `fix/revert-merged-hero-overrides` into `main` first | P0 | All accessibility, speed, security and content fixes reach visitors |
| F-08 / F-09 | Contact form off, handler untested | mailto routes | Decide: keep mailto routes (simple, already good), or set up the mail config on the host, test delivery to support@ with SPF/DKIM, then switch on | P1 | Visitors without a mail app can still reach the team |
| F-10 | Telephone number unconfirmed | `tel:+637270019284` | Confirm the digits with the company; fix the display format to the Philippine standard once confirmed | P1 | Calls connect |
| F-11 | Maps key restriction unknown | Key in `data-maps-key` | In Google Cloud, restrict the key to icontroltech.com referrers and the Maps JavaScript API | P1 | Prevents key misuse and charges |
| F-12 | Map marker unverified | Hard-coded coordinates | Check the coordinates against 228 Chestnut St.; ideally read them from a data attribute beside the address | P2 | Visitors arrive at the right place |
| F-15 | No search or sharing metadata | Title only | Add a meta description from existing About copy, Open Graph tags with a sharing image, LocalBusiness structured data with the existing contact facts, `robots.txt`, `sitemap.xml` | P2 | Better search listings and link previews |
| F-16 | No 404 page or host config | — | Add a simple 404 page in the site's style; HTTPS redirect and caching headers on the host | P3 | Fewer dead ends; faster repeat visits |
| F-18 | Popup depends on modern browser features | `<dialog>`, `inert` | Acceptable for the audience; note the minimum browsers in the docs | P3 | — |
| F-19 | Product content lives in hidden HTML templates | 7 `.Expanded` blocks, cloned on open | Fine at this size; if products change often, move them to a data file in a later phase (no framework needed) | P3 | Easier content updates |
| F-20 | Rate limiting is per IP via temp files | `sys_get_temp_dir()` stamps | Acceptable for low volume; confirm the host's temp folder is private and writable | P3 | Spam protection works on the host |

Redundant or fragile code removed during 2026 (for the record): unused jQuery, `Services.Js` (duplicate scroll handler), the eager Maps script, the disabled "Under Construction" form button, a duplicate logo click handler.

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: engineers and facility heads** at industrial plants, utilities, water districts, airports, government facilities and commercial buildings, mostly in the Philippines. They have a project: automation, SCADA or telemetry, motor drives, power quality, energy management, or hybrid electrification and battery storage. They come to the site to decide whether iControlTech can deliver it, and then to reach an engineer.

Two other audiences use the current content, but neither was ranked as a priority:

- Procurement and government buyers, who check credentials (PCAB license, PhilGEPS membership, partner certifications) before inviting a bid.
- Existing clients, who look for support contacts and after-sales service.

## Product Purpose

This is iControlTech Inc.'s live company website (icontroltech.com). It presents the company's products, services, partner credentials and clients so that engineers with a project will contact the team.

Success means a qualified visitor leaves confident enough to call, email or send an inquiry. Every product and service card already routes to Contact through its "Inquire" button. *(Inferred from the current site, not separately confirmed.)*

## Positioning

iControlTech is a certified system integrator that covers automation and power/energy management from start to finish. The user confirmed all four parts of this claim:

- **Certified partnerships.** Certified Alliance System Integrator Partner of Schneider Electric (Automation, SCADA System and Power Management System). Authorized partner of Danfoss-Vacon, Control Techniques (Nidec) and Narada.
- **End-to-end delivery.** One team handles design, supply, installation, testing, commissioning and preventive maintenance.
- **Critical-infrastructure record.** Clients include water districts and utilities, airports, the power sector, government, manufacturing and commercial sites.
- **24/7 certified engineers.** Experienced, certified system engineers provide round-the-clock technical support.

## Operating Context

- **Location:** 228 Chestnut St., Brgy. San Roque, 1801 Marikina City, Metro Manila. This is the address on the live site, which the owner confirmed is current (30 November 2026). The repository had older ones (57 Dragon St., then 14 Chestnut St., Midtown 1 Subdivision).
- **Business hours:** Mon–Fri 8:00 am–5:00 pm, Sat 8:00 am–2:00 pm. The 24/7 claim covers technical support, not office hours.
- **Contact routes:** telephone (63) 7-2700-19284 (from the live site, confirmed current; it replaced (02) 8-277-4790), mobile +63 917-791-2660, email support@icontroltech.com.
- **Visitors buy by product line and model number.** Most lines are Schneider Electric: Modicon, Magelis, EcoStruxure, PowerLogic, Altivar, ION and PM meters, PowerTag. Others come from Danfoss-Vacon (PCU NX) and Narada (NESP BESS). Specs such as kW and kVAR ranges matter to them.
- **Government work** goes through PhilGEPS, and iControlTech holds a Platinum membership. Contract work requires PCAB licensing, which the company has.
- **Regulatory compliance:** the Electrical Energy Audit service is sold for compliance with RA 11285, the Energy Efficiency and Conservation Act.
- **Staff use:** staff log in to webmail.icontroltech.com through the site's "Login" link.

## Capabilities and Constraints

**Structure**
- A single-page static site: `Index.html`, `IndexStyle.css` and small vanilla JS files (`Header.Js`, `Products.Js`, `ContactForm.Js`, `IndexPage.Js`, `map.js`). There is no framework and no build step.
- Roboto is self-hosted (`assets/fonts/`). Images are served as WebP copies from `Images/web/`.
- **Sections (the original order):**
  - Hero, with a facts row
  - Our Products: a carousel of 7 families, each opening a popup that lists its items
  - Our Services: 7
  - About Us
  - Our Partners
  - Our Clients/Projects: a logo marquee
  - Contact Us, with a map
  - Footer

**Contact form**
- The form is rebuilt and switched off on the page (`data-form="off"`); visitors get email routes and phone numbers instead.
- `Email.php` is secured (validation, header-injection protection, a honeypot, rate limiting) and reads its settings from a config file kept outside the web root (see `mail-config.example.php`).
- To switch it on, the host must run PHP and have that config in place; it has not been tested on a live server.

**Map**
- The Maps API loads only when the map nears the screen. Its key sits in the page (`data-maps-key`) and should be restricted to the site's domain.

**Open questions**
- **Map marker:** the marker's coordinates in `map.js` haven't been checked against the current address (228 Chestnut St.).
- **Telephone format:** "(63) 7-2700-19284" is copied from the live site as written. It doesn't follow the usual Metro Manila landline pattern, so the digits are worth confirming before the tel: links are relied on.
- **Company name casing:** the site uses both "iControlTech Inc." and "IControlTech Inc." (the registered name in the About copy). The preferred form for display is undecided.
- **Incorporation year:** the About copy says the company was incorporated "in May" but gives no year.

## Brand Commitments

- **Name:** iControlTech Inc. It started in January 2013 as the sole proprietorship IControlTech Electrical and Industrial Services.
- **Logos:**
  - full logo: `Images/Company Logo/Logo Green Lit.png`
  - short mark: `Images/Company Logo/iCTI ShortLogo.png`
- **Tagline:** "Enabling business to stay ahead through Innovation."
- **Look:** stay close to the original live design at icontroltech.com: the orange ribbon, the gray photo hero with the navy button, centred headings with their icons. The owner said on 30 November 2026: "I don't want to move away too much from the original design." Improvements go under the hood first; visible departures are proposed before they are built (see [DESIGN.md](DESIGN.md)).
- **Voice:** professional and technical. Copy names real product lines, model numbers and standards instead of generic marketing claims.
- **Experience:** the site should communicate precision, reliability, engineering excellence and technological sophistication. Motion and interaction carry this too: purposeful, precise and restrained, never decorative for its own sake (see [docs/DESIGN-WORKFLOW.md](docs/DESIGN-WORKFLOW.md)).
- **Sign-off:** this is a live company site, so new claims, figures or changes to factual copy need the company's sign-off.

## Evidence on Hand

**Credentials (from the About copy)**
- Certified Alliance System Integrator Partner of Schneider Electric (Automation, SCADA, Power Management System)
- Authorized System Integrator & Service Partner of Danfoss-Vacon for Power Conversion Units (hybrid electrification)
- Authorized Service Partner of Control Techniques (Nidec) Drives
- Authorized partner of Narada for Battery Energy Storage Systems
- Licensed contractor under the Philippine Contractors Accreditation Board (PCAB)
- Platinum Membership in the Philippine Government Electronic Procurement System (PhilGEPS)

**Images**
- **Partner logos:** `Images/Partners Section/` (Schneider ×4, Danfoss, Nidec, Narada).
- **Client logos:** 26 files in `Images/Clients Logo/`. They include Maynilad, Manila Water, PrimeWater, MCWD, Clark Water, Mariveles Water District, Mactan-Cebu, DENR, UNIDO, BDO, Shell, Pepsi, PMFTC, Sofitel, Dusit Thani, Cushman & Wakefield and others. Whether the company has permission to show them is not recorded.
- **Photos:**
  - banner: `Images/Welcome Banner/` (7 photos; photos 1 and 3 are only about 700px wide)
  - About collage: `Images/About/`
  - product and category images: `Images/Product Section/`
  - service images: `Images/Services Section/`

**Not on hand**
- No testimonials, case studies, project write-ups, project counts, capacity figures, team bios or certificate scans exist.
- Future work must not invent any of them. Get real material from the company first.

## Product Principles

1. **Proof over promises.** Every claim ties back to a named partnership, license or real client the company can stand behind.
2. **Speak the engineer's language.** Lead with real product lines, model numbers, specs and standards, not generic marketing.
3. **Every path ends at an engineer.** Wherever a visitor is on the site, a direct route to the team (phone, email or inquiry) is one step away.
4. **One partner for the whole lifecycle.** Present design, supply, installation, commissioning and maintenance as one continuous offer.
5. **Accuracy is part of the brand.** A live company site ships nothing factually uncertain. Open facts stay marked until the company confirms them.

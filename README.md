<div align="center">

<img src="public/favicon.svg" alt="Luxury Stay monogram" width="72" height="72" />

# Luxury Stay

**A premium hotel, lodge and resort website, engineered to be shown to clients.**

Editorial design. Fully responsive. Motion used with restraint.

<br />

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-JSX-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

<br />

[**Live demo**](https://luxury-stay-website.vercel.app/) &nbsp;·&nbsp; [Features](#feature-walkthrough) &nbsp;·&nbsp; [Architecture](#architecture) &nbsp;·&nbsp; [Quick start](#quick-start) &nbsp;·&nbsp; [Adapt it for a client](#adapting-it-for-a-client)

</div>

<br />

> [!IMPORTANT]
> Luxury Stay is a **fictional brand**. Every business detail, room, price, menu, testimonial and team member is invented demo content. The project is **frontend only**: it has no backend, no database, no payment processing and no live availability or reservation system. The README is explicit about this on purpose, and so is the site.

## Table of contents

- [Overview](#overview)
- [Highlights](#highlights)
- [Pages and routes](#pages-and-routes)
- [Feature walkthrough](#feature-walkthrough)
- [How the inquiry flow works](#how-the-inquiry-flow-works)
- [Design system](#design-system)
- [Architecture](#architecture)
- [Component library](#component-library)
- [Accessibility](#accessibility)
- [Performance](#performance)
- [Responsive strategy](#responsive-strategy)
- [Browser support](#browser-support)
- [Tech stack](#tech-stack)
- [Quick start](#quick-start)
- [Configuration](#configuration)
- [Project structure](#project-structure)
- [Adapting it for a client](#adapting-it-for-a-client)
- [Deployment](#deployment)
- [Quality checklist](#quality-checklist)
- [Roadmap](#roadmap)
- [Limitations](#limitations)
- [FAQ](#faq)
- [License and credits](#license-and-credits)
- [Author](#author)

## Overview

Luxury Stay is a complete nine-page website for a boutique hotel, lodge or resort. I built it as a working portfolio piece: something a prospective hospitality client can open on their phone, scroll through, and immediately understand what their own site could feel like.

**The brief I set myself:**

- Look and feel like a real luxury hospitality brand, not a template.
- Be honest about what a frontend can and cannot do. No fake booking engine, no pretend payments.
- Keep all business content in plain data files, so one codebase can be re-skinned for a real property in an afternoon.
- Stay light: five runtime dependencies, no CSS framework, no third-party scripts.

## Highlights

| Area | What you get |
|---|---|
| **Design** | Ivory, champagne gold and charcoal palette; Cormorant Garamond and Jost typography; fluid type and spacing; photography-led layouts with generous whitespace |
| **Motion** | Page transitions, scroll reveals, hero parallax, count-up stats, mask reveals, a scroll progress line; everything respects the "reduce motion" system setting |
| **Navigation** | Sticky navbar that is transparent over hero photos and turns solid on scroll; hides on scroll down, returns on scroll up; animated full-screen mobile menu |
| **Rooms** | Filter by type, sort by price, size or capacity; detail pages with photo gallery, features and a sticky booking summary |
| **Booking** | Search bar and inquiry form with date rules, guest steppers, live validation and a live summary; state travels in the URL |
| **Dining** | Tabbed sample menus with dietary tags, venue profiles, special occasions |
| **Gallery** | Masonry grid with category filters and a full-screen lightbox (keyboard, swipe, focus trap) |
| **Engineering** | Content separated from components, shared design tokens, reusable UI primitives, semantic HTML |

<!--
Screenshots: add images to docs/screenshots/ and uncomment this block.

## Screenshots

| Home | Rooms & Suites |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Rooms](docs/screenshots/rooms.png) |

| Room details | Booking inquiry |
|---|---|
| ![Room details](docs/screenshots/room-details.png) | ![Booking](docs/screenshots/booking.png) |

| Dining | Gallery lightbox |
|---|---|
| ![Dining](docs/screenshots/dining.png) | ![Gallery](docs/screenshots/gallery.png) |

| Mobile home | Mobile menu |
|---|---|
| ![Mobile home](docs/screenshots/mobile-home.png) | ![Mobile menu](docs/screenshots/mobile-menu.png) |
-->

## Pages and routes

| Route | Page | Notes |
|---|---|---|
| `/` | Home | Hero, booking bar, welcome, featured rooms, amenities, dining, gallery, testimonials, offers, contact and location |
| `/rooms` | Rooms & Suites | Type filters, sorting, "included with every stay" strip |
| `/rooms/:slug` | Room Details | Unknown slugs render a friendly "room not found" page |
| `/booking` | Booking Inquiry | Reads `room`, `offer` and date parameters from the URL |
| `/dining` | Dining | Venues, tabbed menus, special occasions |
| `/amenities` | Amenities | Signature facilities, extras grid, opening hours |
| `/gallery` | Gallery | Category filters and lightbox |
| `/about` | About Us | Story, stats, values, timeline, team |
| `/contact` | Contact | Details, message form, directions, FAQ |
| `*` | Not found | Branded 404 page |

## Feature walkthrough

<details>
<summary><strong>Home</strong></summary>

<br />

A full-screen hero with a slow settling zoom, staggered headline entrance and scroll parallax. The booking search bar sits in the hero and carries the visitor's dates and guests into the inquiry form. Below it: welcome story with count-up stats, four featured rooms, an amenities preview, a dining preview on a dark section, a gallery preview with mixed tile proportions, three clearly labelled demo testimonials, three offers, and a contact and location block with a map placeholder.

</details>

<details>
<summary><strong>Rooms and room details</strong></summary>

<br />

Six rooms across Rooms, Suites and Villas. The list page filters by type and sorts by price, size or capacity with animated reflow. Each room has a detail page with a thumbnail gallery (buttons and arrow keys), key facts, a feature list driven by a shared catalogue, "good to know" information, a sticky sidebar, and related rooms that prefer the same category.

</details>

<details>
<summary><strong>Booking inquiry</strong></summary>

<br />

Date pickers whose minimums update as you choose, adult and child steppers, optional room and offer selection, contact details, preferred contact method and a special-requests box with a character counter. Validation runs as you go. The room's capacity is checked against the guest count. On submit, the first invalid field receives focus. A live summary shows the selected room, nights and an indicative price, clearly labelled as not a quote.

</details>

<details>
<summary><strong>Dining and amenities</strong></summary>

<br />

Three dining venues in alternating photo and text rows, an accessible tabbed menu (Breakfast, Lunch, Dinner, Drinks) with price and dietary tags, and special-occasion cards. The amenities page has three signature facility spotlights, a twelve-item grid of extras and an opening-hours table.

</details>

<details>
<summary><strong>Gallery</strong></summary>

<br />

Twenty-three photographs in a masonry grid with category filters. The lightbox is rendered through a portal, locks page scroll, traps focus, closes on Escape, navigates with arrow keys or swipe, and returns focus to the photo that opened it.

</details>

<details>
<summary><strong>About and contact</strong></summary>

<br />

About has a story section, animated stats, four values, a vertical timeline and team cards that use monograms instead of stock portraits. Contact has details, a validated message form with the same review-and-send flow as booking, a "getting here" section, and a native `<details>` FAQ.

</details>

## How the inquiry flow works

The site has no server, so it never pretends to take bookings. It prepares the inquiry and lets the visitor choose how to send it.

```mermaid
flowchart LR
  A["Home booking bar,<br/>room page or offer card"] -->|"dates, guests, room, offer<br/>carried in the URL"| B["Booking inquiry form"]
  B -->|"validation passes"| C["Review panel"]
  C --> D["Email app"]
  C --> E["Gmail"]
  C --> F["WhatsApp"]
  C --> G["Copy to clipboard"]
```

State is carried in the URL, so links are shareable and the form can be pre-filled from anywhere on the site:

| Parameter | Example | Meaning |
|---|---|---|
| `checkIn` | `2026-12-20` | Check-in date (ignored if invalid or in the past) |
| `checkOut` | `2026-12-23` | Check-out date (must be after check-in) |
| `adults` | `2` | Number of adults, clamped to the allowed range |
| `children` | `1` | Number of children, clamped to the allowed range |
| `room` | `executive-suite` | Room slug (ignored if unknown) |
| `offer` | `honeymoon-retreat` | Offer slug (ignored if unknown) |

The contact form follows the same pattern through a shared `SendOptions` component.

## Design system

Every design decision is a CSS custom property in [`src/styles/variables.css`](src/styles/variables.css).

| Token | Value | Role |
|---|---|---|
| Warm ivory | ![#faf6ee](https://img.shields.io/badge/%23faf6ee-faf6ee?style=flat-square) | Page background |
| Soft beige | ![#efe7da](https://img.shields.io/badge/%23efe7da-efe7da?style=flat-square) | Alternate sections |
| Champagne gold | ![#c9a96e](https://img.shields.io/badge/%23c9a96e-c9a96e?style=flat-square) | Accents, primary buttons |
| Deep gold | ![#7f6535](https://img.shields.io/badge/%237f6535-7f6535?style=flat-square) | Gold text on light backgrounds |
| Charcoal | ![#1f1d1a](https://img.shields.io/badge/%231f1d1a-1f1d1a?style=flat-square) | Text and dark sections |

- **Typography:** Cormorant Garamond for headings, Jost for body and buttons. Sizes are fluid, built with `clamp()`.
- **Shape:** near-square corners and soft shadows; sharp edges read as more upscale than rounded app shapes.
- **Spacing:** a 4-point scale plus a fluid section-spacing token.
- **Motion:** one shared easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`) for every animation, so movement feels consistent.
- **Principles:** restraint over decoration, content before chrome, honest copy, and contrast first (deep gold exists because champagne gold is too light for text).

## Architecture

```mermaid
flowchart TD
  main["main.jsx<br/>BrowserRouter + MotionConfig"] --> app["App.jsx<br/>route table"]
  app --> layout["Layout<br/>navbar, footer, page transitions"]
  layout --> pages["pages/*"]
  pages --> features["Feature components<br/>home, rooms, booking, dining, gallery, contact"]
  features --> ui["ui/*<br/>shared building blocks"]
  pages --> data["data/*<br/>content and configuration"]
  features --> data
  features --> utils["utils/*<br/>dates, validation, formatting"]
```

**Decisions worth noting**

- **Content-driven.** Components render data; they do not contain business content. Rooms, menus, offers, FAQs, team and page copy all live in `src/data/`. Re-skinning for a client is mostly editing data files.
- **Page transitions.** `Layout` uses `useOutlet()` inside `AnimatePresence`, so the outgoing page stays rendered while it fades out, then scroll resets to the top.
- **URL as state.** Booking context travels in query parameters, validated and clamped before use, instead of in global state.
- **Colocated styles.** Shared primitives (tokens, buttons, section headings) are global CSS. Larger components own their stylesheet next to them. There is no CSS framework.
- **Single source of truth.** Routes live in `data/navigation.js`; navigation links, route table and page links all read from it.
- **Defensive images.** `SmartImage` provides responsive `srcset`, a fade-in, a loading shimmer and a graceful fallback tile if a photo fails.
- **Reuse over repetition.** Filters, tabs, galleries, feature rows, closing call-to-action bands and the send-options panel are each built once and reused across pages.

## Component library

| Component | Purpose |
|---|---|
| `Button` | Link, anchor or button with five variants and three sizes |
| `Section`, `SectionHeading` | Consistent page rhythm, tone-aware headings |
| `Reveal` | Scroll-triggered fade or mask reveal that respects reduced motion |
| `SmartImage`, `media-frame` | Responsive, fade-in, fallback-safe photography |
| `PageHeader`, `Breadcrumbs`, `CtaBand` | Shared inner-page chrome |
| `FeatureRow`, `ImageCard`, `HoursTable` | Editorial content blocks |
| `FormField`, `NumberStepper` | Accessible form controls with hint and error text |
| `CategoryTabs`, `Accordion` | Filter row and native-`<details>` FAQ |
| `SendOptions`, `WhatsAppButton` | Email, Gmail, WhatsApp and copy actions for prepared messages |
| `AnimatedNumber`, `MapPlaceholder` | Count-up stats and a labelled map stand-in |

## Accessibility

- Skip-to-content link and visible focus rings (gold on dark sections).
- Semantic landmarks and a single `h1` per page with an ordered heading hierarchy.
- Forms use real labels, hint and error text linked with `aria-describedby`, `aria-invalid`, and focus on the first invalid field.
- Tabs follow the ARIA tab pattern with arrow keys, Home and End.
- The mobile menu and the lightbox trap focus, close on Escape, lock page scroll and restore focus.
- Live regions announce result counts and copy confirmations; validation summaries use `role="alert"`.
- Decorative icons are hidden from assistive technology, and linked cards use a single stretched link with a descriptive hidden label.
- Every animation and parallax effect is disabled when the visitor prefers reduced motion.

## Performance

- **Responsive images:** `srcset` and `sizes` on every photograph; below-the-fold images load lazily; the hero loads eagerly with high fetch priority.
- **Stable layout:** media containers declare aspect ratios, which limits layout shift while images load.
- **Lean dependencies:** five runtime packages, no CSS framework, no third-party scripts.
- **Fonts:** Google Fonts with `preconnect` and `display=swap`.
- **Caching:** hashed build assets are served with a long-lived immutable cache header (see `vercel.json`).

<!--
After deploying, run Lighthouse (mobile) from Chrome DevTools and record your results here.

| Performance | Accessibility | Best Practices | SEO |
|:-:|:-:|:-:|:-:|
| -- | -- | -- | -- |
-->

## Responsive strategy

- Mobile-first CSS with progressive enhancement at several breakpoints.
- Fluid type and spacing tokens rather than fixed sizes.
- Layouts reflow: rooms go from 1 to 2 to 3 to 4 columns, the gallery from 1 to 2 to 3 columns, forms and summaries stack on small screens.
- Large displays (1600px and 2200px) scale type and widen the content area.
- Phone-specific touches: a slim "Book Your Stay" bar after scrolling, safe-area padding for notched devices, dynamic viewport units for the lightbox, and hover-only effects limited to devices that can hover.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. The CSS uses `clamp()`, `aspect-ratio`, `backdrop-filter`, and viewport units with fallbacks. The image-loading shimmer uses `:has()` and simply does not appear in browsers without it.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React with Vite (JavaScript, JSX) |
| Routing | React Router DOM |
| Animation | Framer Motion |
| Icons | Lucide React |
| Styling | Plain CSS with design tokens |
| Hosting | Vercel |

## Quick start

Requires a current Node.js LTS release (see the Vite documentation for the minimum supported version).

```bash
git clone https://github.com/YOUR-USERNAME/luxury-stay-demo.git
cd luxury-stay-demo
npm install
npm run dev
```

Open the local address Vite prints.

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Configuration

### Environment variables

| Variable | Required | Description |
|---|:-:|---|
| `VITE_WHATSAPP_NUMBER` | No | Number for the WhatsApp option, in international format with digits only (for example `911234567890`) |

Copy `.env.example` to `.env.local`, set the value and restart the dev server. `.env.local` is git-ignored. On Vercel, add the variable under **Project Settings, Environment Variables**; it is read at build time, so redeploy after changing it. Until a number is set, WhatsApp buttons render disabled with an explanatory hint.

### Where things live

| What you want to change | File |
|---|---|
| Brand name, tagline, address, phone, email, social links | `src/data/siteConfig.js` |
| Rooms, prices, currency, sort options | `src/data/rooms.js` |
| Room feature catalogue | `src/data/roomFeatures.js` |
| All photography | `src/data/images.js` |
| Menus, venues, occasions | `src/data/dining.js` |
| Amenities and opening hours | `src/data/amenities.js` |
| Gallery photos and categories | `src/data/gallery.js` |
| Offers, testimonials | `src/data/offers.js`, `src/data/testimonials.js` |
| Booking and contact limits, topics, FAQs | `src/data/booking.js`, `src/data/contact.js` |
| Navigation and route paths | `src/data/navigation.js` |
| Colours, type scale, spacing, motion | `src/styles/variables.css` |

### Examples

**Add a room** (`src/data/rooms.js`):

```js
{
  slug: 'garden-cottage',
  name: 'Garden Cottage',
  category: 'Villas',               // Rooms | Suites | Villas
  tagline: 'A private cottage among the trees.',
  description: 'One-line summary shown on cards.',
  longDescription: ['First paragraph.', 'Second paragraph.'],
  guests: 3,
  size: 55,                          // square metres
  beds: '1 king bed',
  view: 'Garden view',
  priceFrom: 520,
  features: ['kingBed', 'gardenView', 'wifi', 'ac'],   // keys from roomFeatures.js
  image: images.rooms.gardenCottage,
  gallery: [images.rooms.gardenCottage],
  featured: false,                   // true to show it on the homepage
}
```

**Change the currency** (`src/data/rooms.js`):

```js
export const currency = { code: 'INR', locale: 'en-IN' };
```

Then update the `priceFrom` values and the menu prices in `src/data/dining.js`.

**Swap a photograph** (`src/data/images.js`): replace the `id` with the part of the Unsplash image address that looks like `photo-1234567890-abcdef`, or point `SmartImage` at a local file with its `src` prop.

## Project structure

<details>
<summary><strong>Expand the folder tree</strong></summary>

```text
src/
  components/
    booking/     BookingForm, BookingSummary, InquiryReady
    contact/     ContactForm
    dining/      MenuTabs
    gallery/     Lightbox
    home/        Hero, BookingBar, Welcome, FeaturedRooms, AmenitiesPreview,
                 DiningPreview, GalleryPreview, Testimonials, Offers, ContactLocation
    layout/      Navbar, MobileMenu, Footer, Logo, Layout, PageTransition,
                 ScrollProgress, BackToTop, MobileBookBar
    rooms/       RoomCard, RoomFilters, RoomGallery, RoomFeatures, RoomSidebar
    ui/          Button, Section, SectionHeading, Reveal, SmartImage, PageHeader,
                 Breadcrumbs, CtaBand, FeatureRow, ImageCard, HoursTable, FormField,
                 NumberStepper, CategoryTabs, Accordion, SendOptions, WhatsAppButton,
                 AnimatedNumber, MapPlaceholder, PageStub
  data/          siteConfig, navigation, images, home, rooms, roomFeatures, amenities,
                 dining, gallery, testimonials, offers, booking, contact, about
  pages/         Home, Rooms, RoomDetails, Booking, Dining, Amenities, Gallery,
                 About, Contact, NotFound, DesignSystem
  styles/        variables, base, layout, components
  utils/         cx, dates, format, validation, inquiry, whatsapp
  App.jsx        route table
  main.jsx       entry point
```

</details>

A `/design-system` route renders the tokens, type scale, buttons and routes for quick visual checks while developing. Remove it before handing a build to a client.

## Adapting it for a client

- [ ] Update brand, address, phone and email in `src/data/siteConfig.js`
- [ ] Replace rooms, prices and currency in `src/data/rooms.js`
- [ ] Replace the photography in `src/data/images.js` with the client's own
- [ ] Update menus, amenities, offers, team and FAQs in `src/data/`
- [ ] Replace the map placeholder with a real map embed
- [ ] Replace the demo testimonials and team with real ones, or remove those sections
- [ ] Set the client's WhatsApp number locally and in the Vercel environment variables
- [ ] Remove the demo notices and fictional-content notes
- [ ] Remove the `/design-system` route
- [ ] Connect a booking engine or a form service if live reservations are required (not included)

## Deployment

Deployed on [Vercel](https://vercel.com).

1. Push the repository to GitHub.
2. In Vercel choose **Add New, Project** and import the repository.
3. Keep the detected settings: framework **Vite**, build command `npm run build`, output directory `dist`.
4. Optionally add `VITE_WHATSAPP_NUMBER` under Environment Variables.

`vercel.json` rewrites every route to `index.html`, so deep links and page refreshes work with client-side routing, and it gives hashed build assets a one-year immutable cache. Any static host works; on others, add an equivalent rewrite rule (for example a `_redirects` file on Netlify).

## Quality checklist

A manual pass I run before every release:

- [ ] `npm run build` completes with no errors
- [ ] Every route loads, and refreshing on `/rooms/<slug>` and `/booking` does not 404
- [ ] Navbar: transparent over hero, solid on scroll, hides and returns on scroll direction
- [ ] Mobile menu: opens, closes (button, Escape, link), traps focus, locks scroll
- [ ] Booking bar and inquiry form: empty submit, invalid dates, over-capacity guests, valid submit
- [ ] Email, Gmail, copy and (when configured) WhatsApp actions from both forms
- [ ] Gallery filters and lightbox: keyboard, swipe, focus return
- [ ] Menus: tab arrows, Home and End
- [ ] Keyboard-only pass through every page
- [ ] Reduced-motion system setting: parallax, count-up and reveals stop
- [ ] Widths 320, 375, 768, 1024, 1280 and 1920 with no horizontal scroll
- [ ] Every photograph loads (a beige "LS" tile marks a failed image)
- [ ] Lighthouse (mobile): Performance, Accessibility, Best Practices, SEO

## Roadmap

Ideas for taking this from demo to production:

- [ ] Route-level code splitting
- [ ] Headless CMS for rooms, menus and offers
- [ ] Form backend or serverless function so inquiries reach the property directly
- [ ] Booking-engine integration with live availability and rates
- [ ] Interactive map embed
- [ ] Multi-language support
- [ ] Unit tests for the validation and date utilities, and end-to-end tests for the inquiry flow
- [ ] Structured data for hotel and restaurant search results

## Limitations

- No backend, database or user accounts
- No payment processing
- No live availability, pricing engine or channel manager
- No content management system
- No interactive map (a labelled placeholder is used)
- Photographs, testimonials, team members and business details are placeholders

## FAQ

**Why is there no booking engine?**
A booking engine needs real inventory, rates and a payment provider. This project demonstrates the front-of-house experience and says plainly that nothing is reserved. The inquiry flow is built so a real engine or a form backend can be connected later.

**Why plain CSS instead of Tailwind or a component library?**
The design depends on a small set of tokens and a consistent rhythm, which CSS custom properties express directly. It also keeps the bundle light and the styling fully legible to the next developer.

**Why does "Send by Email" sometimes do nothing?**
It opens the computer's default mail app, and some systems have none set up. That is why Gmail and copy-to-clipboard options sit next to it.

**Why Unsplash photography?**
It lets the demo look finished without licensing cost. For a real client, replace every image in `src/data/images.js` with their own photography.

## License and credits

This repository is a portfolio demonstration. Please contact the author before reusing the design or code in a commercial project.

- Photography from [Unsplash](https://unsplash.com), under the Unsplash License. Use the client's own photography for a real project.
- Icons by [Lucide](https://lucide.dev).
- Fonts: Cormorant Garamond and Jost via [Google Fonts](https://fonts.google.com).

## Author

**YOUR NAME**
Freelance web developer, building websites for hotels, lodges, resorts and vacation properties.

[Portfolio](https://YOUR-PORTFOLIO-URL) &nbsp;·&nbsp; [GitHub](https://github.com/YOUR-USERNAME) &nbsp;·&nbsp; [LinkedIn](https://linkedin.com/in/YOUR-HANDLE) &nbsp;·&nbsp; [Email](mailto:YOUR-EMAIL)

Interested in a site like this for your property? Get in touch.

<br />

<div align="center">
<sub>Luxury Stay is a demonstration project. All brand content is fictional.</sub>
</div>

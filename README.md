# Frontend Mentor - Conference ticket generator solution

This is a solution to the [Conference ticket generator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/conference-ticket-generator-oq5gFIU12w). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Development](#development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Complete the form with their details
- Receive form validation messages if:
  - Any field is missed
  - The email address is not formatted correctly
  - The avatar upload is too big or the wrong image format
- Complete the form only using their keyboard
- Have inputs, form field hints, and error messages announced on their screen reader
- See the generated conference ticket when they successfully submit the form
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

| Desktop — form                                 | Desktop — ticket                                   |
| ---------------------------------------------- | -------------------------------------------------- |
| ![Desktop form](./screenshot-desktop-form.webp) | ![Desktop ticket](./screenshot-desktop-ticket.webp) |

| Mobile — form                                | Mobile — ticket                                  |
| -------------------------------------------- | ------------------------------------------------ |
| ![Mobile form](./screenshot-mobile-form.webp) | ![Mobile ticket](./screenshot-mobile-ticket.webp) |

### Links

- Solution URL: [Vercel](https://conference-ticket-generator-main-three.vercel.app/)
- Live Site URL: [mmalabugin.ru/ConferenceTicketGenerator](https://mmalabugin.ru/ConferenceTicketGenerator/)

## My process

### Built with

- **[Stencil 4](https://stenciljs.com/) web components** — this challenge's new framework. Every piece of UI is a standards-based custom element (`<ctg-ticket-form>`, `<ctg-ticket-card>`, …) compiled by Stencil into lazy-loaded bundles. `stencil build --prerender` renders the page to static HTML with hydration annotations, so the form is on screen before any JavaScript runs.
- **Scoped styles instead of Shadow DOM.** Components use `scoped: true`: Stencil rewrites selectors with a component-specific class, which isolates CSS like Shadow DOM would, but keeps the elements in the light DOM — so `<label for>`, native form submission, `:has(input:focus-visible)` and the password manager / autofill all work across component boundaries.
- **FSD on top of components.**
  - `shared` — design tokens, `ctg-text-field`, functional components `FieldMessage` / `InfoIcon`, shared CSS for labels and the page intro, validation helpers (`isEmail`, `isGithubUsername`), `assetUrl`, object-URL helpers
  - `entities/attendee` — draft/error types, validators and messages, field order
  - `entities/ticket` — `createTicket`, ticket number generator, `ctg-ticket-card`
  - `features/avatar-upload` — drag-and-drop / click upload with preview, remove and change
  - `widgets` — `ticket-form` (with a pure state model), `ticket-confirmation`, `page-decor`, `site-header`, `site-footer` (attribution)
  - `pages/ticket-generator`, `app` (global styles and the root element)
- **Logic outside components.** The form is a reducer-like module (`createInitialFormState`, `changeTextField`, `selectAvatar`, `removeAvatar`, `submitForm`) of pure functions; the component only wires DOM events to it, owns the object-URL lifetime and moves focus. Errors are validated on submit and then re-validated live only for fields that already show an error, so the user is not shouted at while typing.
- **Accessibility.** Each control has a real label, `aria-invalid` and `aria-describedby` pointing to an `aria-live="polite"` region that holds the hint or the error. On a failed submit focus goes to the first invalid field; on success it moves to the confirmation heading (`tabindex="-1"`). The file input stays a native, visually hidden `<input type="file">`, so it is reachable with Tab and opens with Enter/Space; once a photo is chosen, “Remove image” / “Change image” are real buttons. The ticket number reads as “Ticket number #01609”.
- **Performance.** About 36 kB gzipped for the whole page (HTML, CSS with the font, JS). Inconsolata is subset with fontTools to ASCII plus typographic quotes, pinned to `wght` 400–800, 11 kB woff2, and inlined as a data URI with `font-display: block` — no font request and no swap. Backgrounds are WebP at 2× (7–27 kB); the vertical lines are a CSS gradient, not an SVG; hashed `build/p-*` files get immutable caching in nginx and on Vercel.
- Desktop-first CSS, `em` media queries, `rem` sizes, motion only inside `@media (prefers-reduced-motion: no-preference)`.
- **Tests:** Vitest 5 + `@stencil/vitest` (its Vite plugin compiles components from source on the fly) + happy-dom — 106 tests: unit tests for validation, the attendee and ticket models and the form state; component tests for every element (events, ARIA, focus, drag and drop); and an integration test that walks the whole page from empty submit → oversized photo → invalid email → generated ticket. Plus ESLint (typescript-eslint) and `tsc --noEmit`.

### What I learned

- **Prerendering needs a `data-stencil` script.** Without `<script type="module" src="build/ctg.esm.js" data-stencil>` Stencil treats the page as a plain static site and skips the hydration annotations (`s-id` / `c-id`); the client then renders a second copy of every component next to the prerendered one.
- **`baseUrl` defines the output folder.** For prerendering it must be an absolute URL, and its path decides where files land (`www/ConferenceTicketGenerator/`). Combined with `trailingSlash: true` the page links its bundles relatively, so `main` (Vercel, `/`) and `deploy` (`/ConferenceTicketGenerator/`) differ only by the default of `BASE_PATH` in `stencil.config.ts`.
- **Prop names share a namespace with `HTMLElement`.** A prop called `inputMode` silently collides with the element's own `inputMode` property — it became `keyboard`.
- **Test environment quirks.** Stencil's default `mock-doc` has no focus management, so component tests run on happy-dom; inside that environment the global `Event` is not the DOM implementation, so synthetic events are built from `CustomEvent` in one shared helper.
- **Keep the specific error.** If a too-large photo is rejected and the user presses submit, the form keeps “File too large…” instead of replacing it with the generic “Please upload your photo”.
- **Pixel matching by measurement.** Element boxes, text weights (“ink mass” per element across 400–800) and decor positions (mask correlation) were compared with the JPG designs in Python/Pillow; the desktop form is within ±1 px. One fractional pixel (a 24 px subtitle with `line-height: 1.2` = 28.8 px) shifted the whole form by 0.8 px and anti-aliased the button edge into the next row — fixed by absorbing it in the form's top margin.

### Continued development

- Real email sending and a downloadable ticket (canvas or SVG → PNG).
- Cropping the avatar to a square in the browser before preview.

### Useful resources

- [Stencil: prerendering](https://stenciljs.com/docs/static-site-generation) and [`www` output target](https://stenciljs.com/docs/www).
- [`@stencil/vitest`](https://github.com/stenciljs/vitest).
- [Accessible form validation (WebAIM)](https://webaim.org/techniques/formvalidation/).
- [Feature-Sliced Design](https://feature-sliced.design/).

## Development

```bash
npm install
npm start            # dev server with watch
npm test             # vitest (unit + component + integration)
npm run lint         # eslint
npm run typecheck    # tsc --noEmit
npm run build        # prerendered static site → www/
```

Deploy convention: `main` targets **Vercel** (`BASE_PATH` defaults to `/`). The `deploy` branch changes the default to `/ConferenceTicketGenerator/`; Jenkins builds that branch into an nginx image (Docker Hub `1t1scool/conference-ticket-generator-main`) and Kubernetes serves it at `mmalabugin.ru/ConferenceTicketGenerator/`.

## Author

- Website - [mmalabugin.ru](https://mmalabugin.ru/)
- Frontend Mentor - [@1t1sCooL](https://www.frontendmentor.io/profile/1t1sCooL)
- Twitter - [@vi_el_mar](https://www.twitter.com/vi_el_mar)
- Telegram - [@ItIsCooL](https://t.me/ItIsCooL)

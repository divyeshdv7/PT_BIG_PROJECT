# PT BIG Project House — React Website

A responsive bilingual (Bahasa Indonesia / English) React website based on the supplied PT BIG Project House brochure.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in this folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Customize before publishing

- Replace `YOUR-COMPANY-EMAIL@example.com` in `src/App.jsx` with the official email address.
- Add official phone, WhatsApp, office address and social media details if desired.
- Confirm the business-unit names and descriptions. The six units are based on the brochure's visible labels: Event Organizer, Agriculture, PT BIG Project Building, TRIP, Tourism, and Fashion & Accessories.
- The brochure reference is included at `public/brochure-reference.webp`.

## Notes

The contact form currently opens the visitor's email application via `mailto:`. It does not save submissions or send email through a backend. A production form needs a backend or form service.

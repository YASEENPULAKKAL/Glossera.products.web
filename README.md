# GLOSSERA Automotive Care

A responsive React, TypeScript and Vite product showcase for GLOSSERA, with product enquiries rather than checkout or payment flows.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Update product and business information

- Product copy, categories and packaging placeholders live in `src/data/products.ts`.
- Set confirmed contact details and social profile URLs in `src/config.ts`. Keep unconfirmed values empty. A configured email opens a prefilled draft in the visitor’s email app; the site does not store or send form data to a server.
- The optional WhatsApp link appears only when a confirmed number is entered in `src/config.ts`.
- Replace product usage guidance and packaging placeholders only when final label information is available.

## Visual assets

`public/images/` contains original, locally bundled automotive-care scene illustrations. The home hero uses an accessible, reduced-motion-aware sequence of distinct scenes with crossfades; it is not a generated video. Product packaging artwork is rendered as SVG by `src/components/ProductVisual.tsx`.

All imagery is local so the site does not depend on third-party image or font hosts at runtime.

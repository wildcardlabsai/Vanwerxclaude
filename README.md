# VANWERX: Transporter Accessories website

Brand website and product catalogue for VANWERX. Products are shown here; every purchase happens on the product's own Etsy listing. There is no basket, checkout, payment, account or order system.

Built with React, TypeScript and Vite. The only other runtime dependencies are `react-router` for routing and `lucide-react` for icons.

## Getting started

```bash
npm install
npm run dev       # local development
npm run build     # type-check and production build to dist/
npm run preview   # serve the production build
npm run build:preview  # self-contained copy for hosted previews (dist-preview/)
```

`build:preview` uses relative paths and in-memory navigation, so it works inside sandboxed preview hosts that can't serve clean URLs. Use `npm run build` for the real site.

## Where to change things

| To change… | Edit |
| --- | --- |
| Products (add, edit, hide, reorder, feature) | `src/data/products.ts` |
| Categories / collections | `src/data/categories.ts` |
| Etsy shop URL, social links, contact details, contact-form endpoint | `src/data/settings.ts` |
| Navigation menus | `src/data/navigation.ts` |
| Homepage copy: brand intro, "How buying works", product spotlight, FAQs | `src/data/home.ts` |
| "Which Transporter do I have?" guide | `src/data/generations.ts` |
| Customer reviews and Etsy rating | `src/data/reviews.ts` |
| "In the van" photo strip | `src/data/gallery.ts` |

### Adding a product

Add one object to the `products` array in `src/data/products.ts`. The homepage, shop, collections and footer all read from it, so nothing else needs editing.

- `etsyUrl`: the product's own Etsy listing URL. While it's empty, the card shows "Listing coming soon" with a disabled button.
- `image`: put the photo in `public/images/products/` and reference it as `/images/products/<file>.jpg`. (Background photos used by the hero and banners live in `src/assets/images/`.) An empty value shows a branded "Photo coming soon" panel.
- `compatibility`: only the generations you've confirmed (`'T4' | 'T5' | 'T6'`). These drive the shop's Transporter filter.
- `featured: true` puts it in the homepage Featured Products row (five fit across on desktop).
- `active: false` hides it everywhere without deleting it.

### Homepage sections that appear when you add content

- **Reviews:** add genuine reviews (for example copied from your Etsy shop) to `src/data/reviews.ts`, plus your Etsy average rating and review count. The section stays hidden while the list is empty.
- **In the van:** add photos to `public/images/gallery/` and list them in `src/data/gallery.ts`. Hidden while empty.

### Links that are switched off until configured

Any empty URL in `settings.ts` is hidden or shown as disabled, never as a dead link:

- **Etsy shop URL:** when set, an "Etsy Store" link appears in the main navigation and the footer button becomes live.
- **Social URLs:** icons show dimmed and unclickable until set.
- **Contact form:** without `formEndpoint` the form says plainly that messages can't be sent yet. Set it to a form service endpoint (e.g. Formspree) to enable sending.
- **`siteUrl`:** set it once the domain is live to enable canonical and absolute Open Graph URLs.

## Pages

`/` home · `/shop` catalogue (search, category and Transporter filters, shareable via `?q=`, `?category=`, `?gen=`) · `/collections` · `/about` · `/contact` · `/privacy` · `/terms`

## Deployment

This is a single-page app with clean URLs, so the host must serve `index.html` for unknown paths. The repo includes `public/_redirects` (Netlify) and `vercel.json` (Vercel). On other hosts, add an equivalent rewrite.

## Assets still needed

- Real product photography. The five current product photos and the Interior & Storage category image are cropped from the design mockup and are low resolution. The other six products have no photo yet.
- Each product's Etsy listing URL, plus the Etsy shop URL.
- Social media URLs and contact details.
- Final Privacy Policy and Terms wording (both pages carry short interim text).
- Your own delivery, returns and international shipping details for the FAQ (currently they point to each Etsy listing), and a line about who is behind VANWERX for the brand intro.

# Veyra Textiles

**Woven for possibilities.** Veyra Textiles is a fictional Surat-based textile supplier created as a portfolio demonstration for wholesale and manufacturing enquiries.

## Explore the demo

- Browse 12 illustrative fabrics across cotton, polyester, viscose and rayon, and blends. Combine case-insensitive search with category filters.
- Open fabric detail pages for sample specifications, finishes, colors, applications, and related fabrics.
- Explore the fictional company story and an illustrative manufacturing workflow.
- Try the product-specific enquiry form and WhatsApp simulation using sample details. These interactions stay in the browser and send and save no personal information.

The site uses Next.js App Router with static export, React, strict TypeScript, Tailwind CSS, and Lucide icons. Images and fonts are self-hosted. See [asset credits](ASSET_CREDITS.md) and [third-party notices](public/licenses/README.txt).

## Local setup

Use Node.js 24 and npm. The development runtime is pinned in `.nvmrc`.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/`. To verify a production export:

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
npm audit
```

The suite includes axe accessibility checks. Run `npm run test:screenshots` to capture seven views into ignored local working output.

## Static hosting

The export is written to `out/`. For a site mounted below the domain root, use the same base path at build and test time:

```sh
NEXT_PUBLIC_BASE_PATH=/veyra-textiles-public npm run build
NEXT_PUBLIC_BASE_PATH=/veyra-textiles-public npm run test:e2e
NEXT_PUBLIC_BASE_PATH=/veyra-textiles-public npm start
```

Serve directory indexes and the exported `404.html` at the matching mount. The GitHub Pages workflow is manual, runs only from `main`, and reads the base path from Pages configuration. The fictional portfolio demo uses page-level `noindex` metadata. Project-path `robots.txt` does not control origin-wide crawling.

Third-party notices apply to their respective dependencies and assets. This distribution grants no separate open-source license for the original project code.

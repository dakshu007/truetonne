@AGENTS.md

# TrueTonne

Landing page for TrueTonne, CBAM software for Indian exporters of steel and aluminium goods. CBAM is the EU's carbon tax on imports. Only the landing page exists. The software it describes isn't built, so the page says "early access".

`README.md` holds the "What's left" list, the table of settings, and the sign-up, analytics and hosting steps. Update that list when you finish something on it.

## Commands

- `npm install`, then `npm run dev` for http://localhost:3000
- `npm run typecheck` and `npm run build` before every commit. There are no automated tests.
- `npm run build:pages` makes plain files in `out` for GitHub Pages. `.github/workflows/pages.yml` runs it on every push to `main` and publishes to https://dakshu007.github.io/truetonne/ once Pages is on.
- Scores: `npm run build && npm start`, then `npx lighthouse@13.9.1 http://localhost:3000` for phones and the same with `--preset=desktop` for computers. It needs Chrome. In a container add `--chrome-flags="--headless=new --no-sandbox"`.

## The owner's rules

- Performance, Accessibility, Best Practices and SEO stay at 100, and Agentic Browsing at 3/3, on phone and desktop. Measure after any change to the page.
- The page must look right on phones, tablets, laptops and desktops. Look at it at 390, 820, 1366 and 1920 pixels wide.
- The design must feel premium and app-like, with smooth scrolling.
- Icons come from `lucide-react`. Fonts are Google Sans (headings, labels, buttons) and Poppins (text).
- The page must work well for AI search: Gemini first, then ChatGPT, Claude, DeepSeek and Perplexity.
- Ask before using or signing in to any outside service. The owner decides where the site is hosted.

## How it is built

- `src/pages` is the website. React turns it into plain HTML at build time, and no React runs in the browser (`unstable_runtimeJS: false`). Hooks, state and `onClick` do nothing there.
- `src/client` is the browser script, in plain TypeScript. `main.ts` starts the code check, calculator, form and menu. It finds elements by id, class or data attribute, so change the markup and the script together.
- `src/app` has the sign-up route, `llms.txt`, `llms-full.txt`, robots, sitemap, manifest and 404 page. It has the full Next.js runtime, so the software itself goes here.
- Write every address on this site with `at()` from `src/config/site.ts`, for example `at("/privacy")`. GitHub Pages serves the site from `/truetonne`, so a bare `/privacy` breaks there.
- GitHub Pages has no server: no `/api` routes and no custom headers. There the form posts straight to `NEXT_PUBLIC_LEAD_URL` (`src/client/form.ts`).
- `src/lib` is shared by the server and the browser script. Keep it small.
- `src/styles` is bundled and placed inside each page's HTML.
- `scripts/client.mjs` makes `src/generated` and `public/_client`. `npm run dev` and `npm run build` run it. Never edit or commit those two folders.
- Dates, questions, prices and sources come from `src/content/page.ts` and `src/config/site.ts`. The page, the structured data and both llms files read them, so change them there once.

## What keeps the scores at 100

- Keep the landing page in `src/pages`. With the Next.js runtime its Performance score on phones was 94.
- three.js, Lenis and the analytics code start on the visitor's first move, touch, scroll or key press (`wake()` in `src/client/main.ts`). Keep them behind it.
- `src/lib/format.ts` formats numbers by hand, because the first `Intl.NumberFormat` takes about 60 ms on a slow phone.
- Lower sections use `content-visibility: auto` until the visitor does something (`src/styles/base.css`). The calculator and the footer are left out, because the contrast check misreads dark sections that aren't laid out yet.
- The first screen shows a picture of the coil, and the 3D scene takes over from the same view. If you change the camera, shape, colours or strip text in `src/client/coil-scene.ts`, make new pictures for `public/coil-*` from the scene at rest: `wide` at 1600×1000 and `tall` at 800×800, rendered at twice the size, with `cooled` on for `coil-cool-*`.
- The font files hold only English letters, digits and common signs. Any other character needs a new subset.

## Facts on the page

- Every CBAM date, price and code was checked on 25 December 2026 against the sources in the footer. Don't add or change one without an official source. Update `checkedOn` in `src/config/site.ts` after re-checking.
- The 2028 product list comes from a provisional text. Say so until it becomes law.
- For steel and aluminium, CBAM counts only direct emissions today, not electricity. Ask factories for steel bills, mill certificates and fuel bills, never power bills.
- The sample factory is made up and labelled as a sample. Never add testimonials, customer logos or results that aren't real.
- Write for factory owners who may not know CBAM: plain words, short sentences, and say who pays.

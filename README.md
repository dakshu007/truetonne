# TrueTonne

Landing page for TrueTonne, CBAM software for Indian exporters of steel and aluminium goods. CBAM is Europe's carbon tax on imports.

![A steel coil beside the words: Europe is guessing your carbon number. Prove the real one.](public/og.jpg)

Built with Next.js, React and three.js.

**Where it stands on 25 December 2026:** the landing page is finished and tested. The software it describes isn't built yet. The site goes live at https://dakshu007.github.io/truetonne/ once [GitHub Pages is turned on](#put-it-live).

## Continue in Claude Code

**On your phone or in a browser:** [open this project in Claude Code](https://claude.ai/code?repositories=dakshu007/truetonne). If the repository doesn't show up, [give the Claude GitHub app access to it](https://github.com/apps/claude/installations/new).

**On your computer:**

```bash
git clone https://github.com/dakshu007/truetonne.git
cd truetonne
npm install
claude
```

Claude Code reads [`CLAUDE.md`](CLAUDE.md) by itself. It explains how the site is built and what keeps the scores at 100, so you can start with a task:

- "Add my analytics code: ..."
- "Set the WhatsApp number to 91XXXXXXXXXX and the email to ..."
- "Connect the sign-up form to a Google Sheet"
- "Plan the first version of the report software"

## What's left

- [ ] Add the analytics code in `src/config/analytics.ts`
- [ ] Add the WhatsApp number and email in `src/config/site.ts`
- [ ] [Connect the sign-up form](#save-sign-ups-to-a-google-sheet). Until then it tells visitors it could not send.
- [ ] [Turn on GitHub Pages](#put-it-live), then test the link at pagespeed.web.dev
- [ ] Check that the name TrueTonne is free to use, and get a domain
- [ ] Before selling from the site: move it to a host that allows business sites
- [ ] After 4 January 2027: update the carbon price at the top of `src/lib/cbam.ts`
- [ ] When the 2028 product list becomes law: check the codes in `src/lib/cbam-codes.ts`
- [ ] Build the software. Until then, the first reports are made by hand.

## Run it

You need Node 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # check the code for type mistakes
npm run build      # production build
npm start          # run the production build
npm run build:pages  # plain files for GitHub Pages, in the "out" folder
```

## Check the scores

Run `npm run build` and `npm start`. Then, in a second terminal on a computer with Chrome:

```bash
npx lighthouse@13.9.1 http://localhost:3000 --view                    # phone
npx lighthouse@13.9.1 http://localhost:3000 --view --preset=desktop   # computer
```

This is the engine behind web.dev. On 25 December 2026 it gave 100 for Performance, Accessibility, Best Practices and SEO, and 3/3 for Agentic Browsing, on both.

## Change things

| What | Where |
| --- | --- |
| Name, prices, WhatsApp number, email | `src/config/site.ts` |
| Meta title, description and keywords | `src/config/site.ts` |
| Dates, questions, sources | `src/content/page.ts` |
| Section wording | `src/components/sections` |
| Colours and type | `src/styles/base.css` |
| Carbon price and euro rate | top of `src/lib/cbam.ts` |
| Product codes and EU default values | `src/lib/cbam-codes.ts` |
| 3D coil | `src/client/coil-scene.ts` |

## Save sign-ups to a Google Sheet

1. Make a Google Sheet. Open Extensions, Apps Script, and paste this:

```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  // The quote mark keeps phone numbers as text.
  SpreadsheetApp.getActive().getActiveSheet()
    .appendRow([d.at, d.name, "'" + d.phone, d.company, "'" + d.code]);
  return ContentService.createTextOutput("ok");
}
```

2. Choose Deploy, New deployment, Web app. Execute as yourself, access: Anyone.
3. Save the web app address as `LEAD_WEBHOOK_URL`:
   - **GitHub Pages:** [Settings, Secrets and variables, Actions](https://github.com/dakshu007/truetonne/settings/variables/actions), Variables tab, New repository variable. The next push publishes it. Anyone can read this address in the page, so use one that only adds rows.
   - **A host with a server:** its environment variables. The address stays private.
   - **Your computer:** a file called `.env.local`, which is never committed.

Zapier, Make, Slack or your own server also work. Each sign-up arrives as JSON with `name`, `phone`, `company`, `code` and `at`.

## Add analytics

Paste the embed code into `src/config/analytics.ts`. It starts on the visitor's first move, or four seconds after the page loads, so it does not lower the speed score. The privacy page adds a paragraph about it by itself.

## Put it live

### GitHub Pages

Once Pages is on, every push to `main` publishes the site at **https://dakshu007.github.io/truetonne/**. To turn it on:

1. On GitHub's free plan, Pages only works for public repositories. In [Settings](https://github.com/dakshu007/truetonne/settings), scroll to the bottom and choose Change visibility. Everyone can then read the code and this file.
2. In [Settings, Pages](https://github.com/dakshu007/truetonne/settings/pages), set Source to **GitHub Actions**.
3. In [Actions](https://github.com/dakshu007/truetonne/actions/workflows/pages.yml), press Run workflow. It takes about two minutes. After this it runs by itself.

Good to know:

- GitHub [doesn't allow Pages for running an online business](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Use the link to show people the site, and move to another host before selling from it.
- Agentic Browsing shows 2/2 there instead of 3/3. The llms.txt check only looks at the top of a domain, and this site sits in a folder.

### A host with a server

The site also runs on any host for Next.js, such as Vercel:

1. On vercel.com choose Add New, Project, and pick `truetonne`. The default settings are right.
2. Set `LEAD_WEBHOOK_URL`.
3. Add your domain, set `NEXT_PUBLIC_SITE_URL` to it, and redeploy.
4. Test the live address at pagespeed.web.dev. Use the production address, because Vercel tells search engines to skip its preview links and those lose SEO points.

Two Vercel rules to know:

- The free Hobby plan is [only for non-commercial use](https://vercel.com/docs/limits/fair-use-guidelines). This page sells a report, so it needs a paid plan.
- While this repository is private, [only commits written by the account owner are deployed](https://vercel.com/docs/git#using-hobby-teams) on that plan, and only those by team members on a paid one. When Claude Code opens a pull request, merge it yourself with "Create a merge commit".

## Keep the facts current

- **Carbon price.** The EU publishes the price for October to December 2026 on 4 January 2027. After that it changes weekly.
- **2028 product list.** It comes from the provisional text of December 2026. Check it again when the law is adopted.
- **`checkedOn`** in `src/config/site.ts`. Change it whenever you re-check the facts. It shows in the footer.

## SEO words

| Field | Value |
| --- | --- |
| Meta title | CBAM Software for Indian Exporters \| TrueTonne |
| Meta description | CBAM software for Indian exporters. Check your HS code, see what missing data costs, and turn steel bills into the report your EU buyer needs. |
| Focus keyword | CBAM software for Indian exporters |
| Primary keyword | CBAM software |
| Secondary keywords | CBAM report for exporters, CBAM HS code check, CBAM calculator India, CBAM default values India, CBAM 2028 product list, embedded emissions report, CBAM compliance for steel exporters |

## How it stays fast

The website (`src/pages`) is plain HTML made by React on the server. It ships without the Next.js runtime, which alone cost about six points of phone speed score. `scripts/client.mjs` builds the 8 KB script in `src/client` that runs the code check, the calculator and the form. The 3D coil and smooth scrolling load on the visitor's first move, touch or scroll.

The software itself can go in `src/app`, which has the full Next.js runtime.

## For AI tools

- `/llms.txt` is a short guide and `/llms-full.txt` is the whole page as Markdown. Both are made from the page's own content.
- `/robots.txt` welcomes the crawlers behind Gemini, ChatGPT, Claude, Perplexity, DeepSeek and others.
- Structured data covers the company, the software, the prices and every question.
- Both forms carry WebMCP labels, so AI agents in supporting browsers can use them.

## Fonts

Google Sans and Poppins, both under the SIL Open Font License 1.1. The licence texts sit beside the files in `public/fonts`.

To stay small, the files hold only English letters, digits and common signs. Text in another script, such as Hindi, shows in the phone's own font.

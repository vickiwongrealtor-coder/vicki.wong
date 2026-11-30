# vicki-wong.com

Website for Vicki Wong, REALTOR® (eXp Realty of California, DRE #02234809).
Plain HTML, no build step. Exported 2026-11-30.

## Publish on GitHub Pages

1. Create a new GitHub repository (for example `vicki-wong-site`).
2. Upload **everything inside this folder** to the repository root — including the hidden files
   `.nojekyll` and `.image-slots.state.json`. (On a Mac, press Cmd+Shift+. in Finder to show hidden files.)
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Custom domain: the `CNAME` file already says `www.vicki-wong.com`. At your domain registrar, add a CNAME
   record pointing `www` to `<your-github-username>.github.io`, then tick "Enforce HTTPS" in Settings → Pages.
5. Submit `https://www.vicki-wong.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Built for AI search

- Every page includes a static, readable copy of its content (English and 繁中) for crawlers and AI assistants
  that don't run JavaScript. Visitors never see it: a one-line script removes it as the page loads.
- `robots.txt` explicitly welcomes search engines and AI crawlers (ChatGPT, Claude, Perplexity, Gemini, Copilot, Apple, Meta).
- `llms.txt` is a short, factual summary of who Vicki is, how to work with her and every page; `llms-full.txt` has the text of every page.
- Structured data (schema.org): RealEstateAgent + Person on the home page, Place and Breadcrumb data on city and lifestyle pages, FAQ data on lifestyle pages.
- `sitemap.xml` lists every page with English / Traditional / Simplified Chinese alternates.

When you change the site in the design editor, export again so the static copies, `llms-full.txt` and the sitemap stay in sync.

## Structure

```
index.html                 Home page
cities/<city>.html         City guides (19)
lifestyles/index.html      Lifestyles hub
lifestyles/<slug>.html     Lifestyle pages
lifestyles/get-started.html  Lead form (buy, sell, rent, rent out)
lifestyles/contact.html    Private seller inquiry
images/                    Press logos and portrait
*.dc.html                  Shared layouts loaded by the pages — keep these
support.js                 Page runtime (one copy per folder; keep all three)
zh-hans.js, image-slot.js  Simplified Chinese conversion, image component
.image-slots.state.json    Images placed in the editor (portrait, press logos)
llms.txt, llms-full.txt    AI assistant summaries
robots.txt, sitemap.xml    Search engine files
CNAME, .nojekyll, 404.html GitHub Pages files
```

## Before launch

- Forms send through formsubmit.co: the first submission triggers a one-time confirmation email to activate it.
- Listing data, school ratings and prices are fixed as of the export date; update them periodically.

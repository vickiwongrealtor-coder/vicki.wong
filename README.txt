Vicki Wong Real Estate Website - GitHub Pages upload package (SEO-ready)
=========================================================================

What is in here
- index.html                 homepage
- looking-for-dream-house/index.html
                             "Looking for Dream House" sub-landing page for Bay Area buyers
                             (https://www.vicki-wong.com/looking-for-dream-house/),
                             linked from the homepage menu ("Dream House") and footer;
                             its header menu is restyled in soft pink to match the page
- blog/index.html            blog index (menu-only on the homepage, as requested)
- blog/<post>/index.html     11 blog posts, each its own real page
- cities/<city>.html         48 city guides, each its own real page
                             (same URL style as your current site, e.g. /cities/san-jose.html)
- assets/                    images, city maps, boundary data, site.css, site.js
- sitemap.xml                all 62 pages, for Google Search Console
- robots.txt                 points crawlers to the sitemap

Every page has its own title, meta description, canonical URL,
Open Graph tags and structured data (BlogPosting / FAQ / breadcrumbs),
so Google and AI search can find and cite each post and city guide.

Latest changes (2026-12-21): added the "Looking for Dream House"
sub-landing page at /looking-for-dream-house/ for Bay Area buyers
(pink dream-house hero, small white stars, buyer steps including
signing the BRBC, and a buyer contact form emailing
vicki.wong@exprealty.com). The package now has 62 pages.
Previous changes (2026-12-11): the Contact form's questionnaire follows the
"I'm interested in" dropdown (Selling / Buying / Valuation / Investment /
Consultation each show their own questions), and the site now shows the
work email vicki.wong@exprealty.com, which is also where form enquiries go.

Upload steps
1. Back up first: download your repo's current files (or at least index.html).
2. Upload EVERYTHING in this folder to the repo root, keeping the folder
   structure (index.html, looking-for-dream-house/, blog/, cities/,
   assets/, sitemap.xml, robots.txt).
   Replace files when GitHub asks.
3. KEEP the repo's CNAME file - it ties the repo to www.vicki-wong.com.
   Do not delete it. (It is not in this package on purpose.)
4. Commit. GitHub Pages rebuilds in a few minutes.

After it goes live
- Check www.vicki-wong.com, the Dream House page
  (www.vicki-wong.com/looking-for-dream-house/), one blog post
  and one city page.
- Quicker alternative: upload only the changed/new files -
  index.html, the looking-for-dream-house/ folder,
  assets/dream-house-hero.jpg and sitemap.xml - keeping the
  folder structure, and still KEEP the repo's CNAME file.
- In Google Search Console, submit https://www.vicki-wong.com/sitemap.xml
  so Google indexes the new pages faster.

Note: vicki-wong.com (without www) currently redirects to the
github.io address. The site itself is on www.vicki-wong.com, and all
canonical URLs use www, so SEO is fine - but if you want the bare
domain to land on www instead, that is a small DNS change at GoDaddy
(A records to GitHub Pages). Ask Muse for the exact records.

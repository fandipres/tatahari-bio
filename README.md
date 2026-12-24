# tatahari-bio

This repo contains the source code for the landing page of Tatahari: Tugas Harian, an Android daily task app that keeps tasks by date, lets you move unfinished ones to another day, and reminds you even without internet. This landing page serves as the app's introduction page ahead of its Play Store release.

The public site for **Tatahari**, served through GitHub Pages at `https://tatahari.fandipres.my.id`.

| Part | Contents |
|---|---|
| `index.html` | Home page |
| `privacy-policy/`, `terms-conditions/`, `disclaimer/` | Legal pages |
| `assets/` | Styles, script, the local font, logo and icons, app screenshots (light and dark), and the social preview image |
| `404.html` | Not found page |
| `tailwind.config.js`, `tailwind.src.css` | Source for `assets/tailwind.css` |
| `sitemap.xml`, `robots.txt`, `CNAME` | SEO and custom domain |

A plain static site (HTML, compiled Tailwind CSS, and a little JavaScript). After changing Tailwind classes, rebuild the stylesheet with `npx tailwindcss@3.4.17 -i tailwind.src.css -o assets/tailwind.css --minify`. The Plus Jakarta Sans font is served locally, under the SIL Open Font License (`assets/fonts/OFL.txt`).

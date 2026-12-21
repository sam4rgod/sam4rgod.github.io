# FaithOps AI website

Static multi-page site for faithopsai.com, served by GitHub Pages (custom domain set in `CNAME`).

- `index.html` and one HTML file per page (services, five service pages, industries, how-we-work, about, faq, contact, privacy, terms, thanks, 404)
- `styles.css` – styles; `main.js` – mobile menu, footer year and review form checks
- `sitemap.xml`, `robots.txt`, `og-image.png`, `favicon.svg`, `favicon.ico`, `founder-photo.jpg`

## Form

The review form on contact.html posts as a plain HTML form to FormSubmit (formsubmit.co),, which emails each
submission to the samuel@ address on faithopsai.com, then opens thanks.html.

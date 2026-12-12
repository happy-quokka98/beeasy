# BEEASY website (be-easy.org)

A static site: plain HTML, CSS and JS, with no framework and no build tools to install.

## Edit
- Page content: `src/<page>.html` (the first line holds the page title and description)
- Shared header, nav and footer: `src/_layout.html`
- Styles: `assets/css/style.css` (brand colours are at the top)
- Images: `assets/img/`

After editing anything in `src/`, run:

    python build.py

This regenerates the `.html` files in the project root.

## Preview
Open `index.html` in a browser, or run `python -m http.server` and go to http://localhost:8000.

## Deploy
Upload everything except `src/` and `build.py`. Any static host works: Netlify, Vercel, Cloudflare Pages or GitHub Pages.

## Notes
- The contact and newsletter forms open the visitor's email app, so no backend is needed. To collect sign-ups automatically, point the forms at a service such as Formspree or Mailchimp.

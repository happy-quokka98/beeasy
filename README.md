# BEEASY website (be-easy.org), React version

Built with Vite, React 19 and React Router.

## Run locally
    npm install
    npm run dev        # http://localhost:5173

## Build for hosting
    npm run build      # outputs dist/

Upload `dist/` to any static host. Page routes such as /about work on Netlify (`public/_redirects`) and Vercel (`vercel.json`) out of the box. On other hosts, send every path to `index.html`.

## Where things are
- `src/data.js`: contact details, links, partners, Georgify plans, Word of the Day list
- `src/pages/`: one file per page
- `src/components/Layout.jsx`: top bar, header and menu, footer
- `src/components/ui.jsx`: shared pieces (scroll reveal, counters, store buttons, forms)
- `src/styles.css`: all styles (brand colors at the top)
- `public/img/`: images

The forms open the visitor's email app, so no backend is needed.

`static-site/` holds the earlier plain-HTML version, kept for reference.

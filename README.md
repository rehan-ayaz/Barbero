# BARBERO

BARBERO is a React and Vite site with nine pre-rendered pages using clean
extensionless permalinks (`/`, `/about/`, `/services/`, `/reviews/`, `/team/`,
`/gallery/`, `/booking/`, `/blog/`, and `/blog-single/`). Legacy `.html` paths
and non-trailing-slash paths redirect to their canonical clean URLs. Bootstrap,
motion libraries, fonts, icons, photos, and video load from local files.

## Run locally

Use Node.js 20.19 or later and Python 3.

    npm ci
    npm run dev

Open [the development site](http://127.0.0.1:5173/).

    npm run build
    npm run preview

Open [the production build preview](http://127.0.0.1:4173/).

    npm run preview:html

Open [the standardized HTML edition](http://127.0.0.1:8080/).

## Project layout

| Path | Contents |
| --- | --- |
| src/assets | Categorized fonts, icons (`logo-icon`, `logo-white`, `ui`), and images |
| src/components | Reusable `common`, `header`, `footer`, and shared page `sections` |
| src/data | Structured page copy, pricing, reviews, team, blog articles, and asset imports |
| src/hooks | Custom React hooks such as `useBarberoSite` |
| src/layouts | Shared `MainLayout` shell wrapping header, page indicators, content, and footer |
| src/pages | Modular pages (`home`, `about`, `services`, `reviews`, `team`, `gallery`, `booking`, `blog`) |
| src/routes | Route definitions (`routes.js`) and page component registry (`pageRegistry.js`) |
| src/styles | Design tokens (`variables.css`), base (`global.css`), motion, colors, responsive, and vendor CSS |
| src/utils | Form validation, submission, and native date/time picker utilities |
| public | Global runtime scripts (`public/js/`) and background video (`public/video/`) |
| dist | Generated production site with all nine HTML entry pages and assets |
| html | Standalone standardized HTML edition with its development server |
| backups | Source archives from before standardization and before React migration |

## Deployment

Serve the contents of `dist` over HTTP cleanly as a static site. The video host
should support byte-range requests. Both the appointment booking form and article
comment form validate inputs client-side and confirm submissions locally in the
browser. The supplied content includes one article and one blog results page, and
the social icons link to each platform's main website.

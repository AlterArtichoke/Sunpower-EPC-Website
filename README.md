# Sun Power EPC — Website

React (Vite) website for Sun Power EPC Pvt. Ltd., Gandhidham, Kutch.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build
```bash
npm run build      # output in dist/
npm run preview    # serve the production build locally
```

## Deploy (Vercel)
Import this GitHub repo in Vercel → Framework preset **Vite** → Deploy.
`vercel.json` already makes page URLs like `/contact` work on refresh.

## Editing content
- **All text, phone numbers, email, projects, products, team, testimonials:** `src/data/site.jsx`
- **Images:** `public/images/` (hero, projects, products, about, team, backgrounds, icons, brand)
- **Colors & fonts:** variables at the top of `src/styles.css`
- **Pages:** `src/pages/` · **Header/Footer/shared sections:** `src/components/`

## Pages
| URL | File |
|---|---|
| `/` | `src/pages/Home.jsx` |
| `/about-us` | `src/pages/About.jsx` |
| `/projects` | `src/pages/Projects.jsx` |
| `/contact` | `src/pages/Contact.jsx` |
| `/industrial-or-commercial-solar-rooftops`, `/ground-mounted-solar-panels`, `/residential-solar-rooftops` | `src/pages/Product.jsx` (content from `site.jsx`) |

## To do
- Contact form currently opens the visitor's email app (mailto). Connect a form service to receive submissions directly.
- Testimonials, team members and "Our Values" text are placeholders carried over from the old site — replace with real content.
# Sunpower-EPC-Website
# Sunpower-EPC-Website

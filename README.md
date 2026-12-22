# Muhammad Awais — Developer Portfolio

A responsive, dark-first React portfolio built with Vite, Tailwind CSS, Framer Motion, Lenis, React Icons, and Formspree.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`, and preview it with `npm run preview`.

To create a fresh React/Vite scaffold before adding this project's files:

```bash
npm create vite@latest awais-portfolio -- --template react
cd awais-portfolio
npm install
npm install framer-motion lenis react-icons
npm install -D tailwindcss @tailwindcss/postcss postcss autoprefixer
npm run dev
```

## Edit portfolio content

Update `src/data/portfolio.js` to change the profile, skills, experience, project details, education, and languages. The profile's GitHub URL is intentionally `#` until the correct URL is supplied. Replace the `#` project demo and repository URLs with real links when available.

Project artwork lives in `public/projects/` and is referenced by each project's `image` field in `src/data/portfolio.js`. Replace an SVG with your own screenshot and update that path when real screenshots are available. The Walletly artwork is displayed in a phone frame; missing images fall back to a gradient. Project summaries, descriptions, challenges, feature lists, technologies, categories, and links are editable in the same data file.

The downloadable CV is `public/muhammad-awais-cv.txt`. Replace it with a designed PDF and update the download link in `src/components/Hero.jsx` whenever a verified CV is available.

After deployment, add the production URL as an `og:url` meta tag in `index.html`. Update the Open Graph image there if you publish a different preview image.

## Contact form

Name, email, and message are required. The contact form sends submissions to Formspree using `VITE_FORMSPREE_ENDPOINT` in the gitignored `.env` file. The example endpoint is in `.env.example`. Confirm the form is active in your Formspree dashboard.

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/mkjbpwve
```

In Vercel, add `VITE_FORMSPREE_ENDPOINT` under Project Settings → Environment Variables. In Netlify, add it under Site configuration → Environment variables. Restart Vite locally or redeploy after changing the endpoint.

## Deploy

### Vercel

Import the repository into Vercel. Set the build command to `npm run build` and output directory to `dist`. Add `VITE_FORMSPREE_ENDPOINT` in Project Settings → Environment Variables. Deploy.

### Netlify

Import the repository into Netlify. Set the build command to `npm run build` and publish directory to `dist`. Add `VITE_FORMSPREE_ENDPOINT` in Site configuration → Environment variables. Deploy.

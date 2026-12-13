# Pamudu Siriwardhana · Portfolio

**Live site: [pamudusiriwardhana.dev](https://pamudusiriwardhana.dev)**

Personal portfolio website built with **Next.js**, **React**, **TypeScript** and **Tailwind CSS**.
Monochrome (near-black / off-white) one-page design with a light/dark toggle, scroll-reveal animations and button micro-interactions.

Home page sections: Hero · Works · Certifications · About & Journey · Stack · Contact, plus a case-study page per project (`/projects/<slug>`).

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Updating the site

**Almost everything is in one file: [`src/data/profile.ts`](src/data/profile.ts).**

| I want to…                 | Do this                                                                                                                 |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Update my CV**           | Replace `public/cv/Pamudu-Siriwardhana-CV.pdf` with the new PDF. **Keep the same file name.** All download buttons use it. |
| Add a project              | Copy a project object in the `projects` list in `profile.ts` and edit it. Put a cover image in `public/images/projects/` (optional). |
| Add a certification        | Add an entry to `certifications`. Paste the LinkedIn "Show credential" link into `url` to make the card clickable.       |
| Add a skill                | Add it to a group in `skillGroups`. Icon names are listed in `src/components/icons.tsx`.                                 |
| Change my photo            | Replace `public/images/profile.jpg`.                                                                                      |
| Change bio, title, socials | Edit `profile` and `socials` in `profile.ts`.                                                                            |

## SEO setup (before you deploy)

Set the site's public address so canonical links, the sitemap, `robots.txt` and social previews use the right domain. In `.env.local` (and in your host's environment variables):

```
NEXT_PUBLIC_SITE_URL=https://pamudusiriwardhana.dev
```

The site already generates `sitemap.xml`, `robots.txt`, a web manifest, structured data (JSON-LD) for you and each project, and a social share image (`src/app/opengraph-image.tsx`).

## Contact form setup (one time)

The form sends messages to your email through [Web3Forms](https://web3forms.com) (free, no server needed, works on any host).

1. Go to https://web3forms.com, enter `siriwardanapamudu@gmail.com` and click **Create Access Key**. The key is emailed to you.
2. Copy `.env.example` to `.env.local` and paste the key:
   ```
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-key-here
   ```
3. Restart `npm run dev`.
4. When you deploy, add the same variable in your host's settings (Vercel: Project → Settings → Environment Variables).

`.env.local` is git-ignored, so your key is never committed.
Until a key is set, the form shows a message asking visitors to email you directly.

## Cursor effect

The spotlight lives in [`src/components/SpotlightCursor.tsx`](src/components/SpotlightCursor.tsx) and the `.bg-spotlight`,
`.bg-grid-reveal` and `.spot-card` styles in [`src/app/globals.css`](src/app/globals.css).
It turns itself off on touch screens and for visitors who prefer reduced motion.

## Deploying

Recommended: **[Vercel](https://vercel.com)** (made by the Next.js team, free for personal sites).
Import the GitHub repo, add the `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` variable, and deploy. Every push to `main` redeploys automatically.

Netlify also works with no code changes.

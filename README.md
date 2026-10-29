# Harshit Srivastava — Portfolio

Personal site built with Next.js (App Router), Tailwind CSS v4 and the Geist font family. The design follows Vercel Geist with Apple HIG spacing and type, in light and dark themes.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint       # ESLint (Next core-web-vitals + TypeScript)
npm run typecheck  # tsc --noEmit
npm run check      # lint + typecheck
```

## Edit content

Everything on the site comes from `content/site.ts`:

- `site`: name, headline, intro, links, time zone and an optional `resume` path (put the PDF in `public/` and set `resume: "/resume.pdf"`).
  - `twitter`, `zenn` and `portrait` are optional. Set them to show the extra social links and an About-page headshot.
- `projects`: cards on the homepage and the case-study pages at `/projects/<slug>`
- `experience`, `hackathons`, `achievements`, `education`, `skills`
- `posts`: blog entries. A post with a `body` renders at `/blog/<slug>` and appears in the RSS feed; a post with only an `href` links out to Medium, dev.to, Zenn, etc.

Also set `site.url` to your real domain for correct metadata.

## Structure

```
app/
  layout.tsx            fonts, theme provider, nav, footer, analytics
  page.tsx              home: hero, work, experience, hackathons, education, blog, contact
  about/page.tsx
  blog/page.tsx
  blog/[slug]/page.tsx  locally hosted posts
  projects/page.tsx     all projects
  projects/[slug]/      case studies (statically generated)
  feed.xml/route.ts     RSS 2.0 feed
  sitemap.ts            sitemap.xml
  robots.ts             robots.txt
  opengraph-image.tsx   generated social card
  not-found.tsx         styled 404
components/             nav (with mobile menu), theme toggle, project grid and cover, UI pieces
content/site.ts         all copy and data
lib/                    résumé pipeline, auth, date formatting
```

## SEO and sharing

- `app/sitemap.ts` lists the static pages, project case studies and local posts.
- `app/robots.ts` points crawlers at the sitemap and keeps `/admin` and `/api` out.
- `app/opengraph-image.tsx` draws the 1200×630 link preview; the same image is used for Twitter/X cards.
- `/feed.xml` is the RSS feed for locally hosted posts.
- `@vercel/analytics` and `@vercel/speed-insights` are wired into the root layout and report once deployed on Vercel.

## Deploy

Push to GitHub and import the repo on Vercel; no configuration is needed.

# Nevada Pulse

**The Beat of the Silver State.**

Nevada Pulse is a statewide digital news publication built with Next.js (App Router), TypeScript, and Tailwind CSS. It covers politics, business, technology, travel, entertainment, beauty & wellness, sports, and opinion across all of Nevada — Las Vegas, Reno, Carson City, Henderson, Northern Nevada, Southern Nevada, and Rural Nevada. Content lives entirely in Markdown files; there is no database, CMS, or authentication.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build for production:

```bash
npm run build
npm run start
```

## Environment Variables

Copy `.env.example` to `.env.local` and set your site's public URL (used for canonical links, Open Graph tags, and the sitemap):

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

If unset, the site falls back to `http://localhost:3000` automatically, so the project runs without any configuration.

## Publishing a New Article

No source code changes are required to publish a standard article.

1. Create a new `.md` file inside `content/articles/` (the filename becomes the fallback slug).
2. Add valid YAML frontmatter:

   ```yaml
   ---
   title: "Your Headline Here"
   slug: "your-headline-here"
   excerpt: "A one or two sentence summary of the story."
   date: "2026-08-01"
   author: "Nevada Pulse Staff"
   category: "nevada" # nevada | politics | business | technology | travel | entertainment | beauty-wellness | sports | opinion
   location: "Las Vegas" # optional — matches a local page when it corresponds to Las Vegas, Reno, Carson City, Henderson, Northern Nevada, Southern Nevada, or Rural Nevada
   image: "https://images.unsplash.com/photo-example"
   featured: false
   breaking: false
   tags:
     - Example Tag
   ---
   ```

3. Write the article body in Markdown below the frontmatter (paragraphs, `##`/`###` headings, lists, blockquotes, links, bold/italic, and images are all supported).
4. Commit and push the file.
5. Redeploy (Vercel redeploys automatically on push if connected to your Git repository).

The new article is automatically discovered, appears in its category and local archives, is searchable, and is included in the sitemap — no code changes required. The site supports an unlimited number of article files; category and local archives use real pagination (12 articles per page by default) rather than loading everything at once.

## Project Structure

```text
app/            Routes (App Router)
components/     UI components
content/articles/  Markdown article files
lib/            Data access, search, pagination, SEO, and date utilities
types/          Shared TypeScript types
public/         Static assets
scripts/        One-time content generation script used to seed sample articles
```

## Deploying to Vercel

1. Push this repository to GitHub (see below).
2. In Vercel, click **New Project** and import the repository.
3. Set the `NEXT_PUBLIC_SITE_URL` environment variable to your production domain (e.g. `https://nevadapulse.example.com`).
4. Deploy. Vercel will run `npm run build` automatically.
5. Every subsequent push to your main branch redeploys the site, including any new Markdown articles.

## Git

```bash
git init
git add .
git commit -m "Initial Nevada Pulse website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Design System

Nevada Pulse uses a "Desert After Dark" visual identity: deep midnight backgrounds (`--night`), warm sand and paper surfaces (`--sand`, `--paper`), oversized Bodoni Moda editorial headlines, Space Grotesk interface type, and restrained electric-violet accents (`--violet`, `--violet-bright`) used only for the logo slash, labels, links, and small dividers. Coral is reserved for rare breaking-news accents. Every homepage section — the Double Exposure Hero, Pulse Feed, Nevada Now, Cities After Dark, Politics, Business & Technology, Entertainment, Beyond the Lights, Beauty in the Desert, Sports, and Opinion — uses its own distinct editorial layout rather than a single repeated card grid.

## Notes

- Sample economy and scoreboard figures shown in the Business & Technology and Sports sections are static, clearly labeled demonstration data — not live feeds.
- The Signal Bar uses static example content and does not call a weather, time, or news API.
- Images are served from `images.unsplash.com` (configured in `next.config.ts`); a local SVG placeholder (`public/placeholder-image.svg`) is used automatically whenever an article's image is missing or invalid, so the build and every page render safely regardless of image data.

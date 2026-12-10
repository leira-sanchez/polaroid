This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

Use Node **22.23.4** (the version used by the Amplify build) and **Yarn Classic 1.22.22**. Run `nvm use` before installing. The manifest also allows Node 24 for Amplify SSR compatibility.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Color theme

The site follows the system light/dark preference through `prefers-color-scheme`,
including changes while the page is open. Theme colors live in `app/globals.css`;
Tailwind dark variants use the same media query. No saved preference or JavaScript
is required. The embedded Substack signup form retains its own light styling.

## Brand assets

`public/leira-logo.svg` is the full logo used in the shared site header.
`public/leira-bolt.svg` is the standalone mark used for section badges and the SVG favicon.
After updating the bolt, run `node scripts/generate-brand-icons.cjs` to regenerate
the PNG favicon, multi-size ICO, and white-background Apple touch icon from the same SVG.

## Goodreads reading card

The homepage reads Leira's public `currently-reading` shelf (profile `3518990`)
through `/api/currently-reading`. The newest `user_date_added` wins; equal or
missing dates retain feed order, with valid dates taking precedence over missing
dates. Titles, authors, and covers come from RSS; no Goodreads credentials are needed.

If RSS fails (including Goodreads returning 404), the server reads the public
profile's `currentlyReadingReviews` section. This limited fallback selects the
first displayed book, not the newest RSS date, because the profile does not expose
that date or the entire shelf. It never reads other activity sections. Missing or
changed profile markup remains an error rather than clearing the cached shelf.
Both requests share a ten-second deadline. No sign-in or private shelf access is used.

Next.js caches the validated result for 24 hours. The next visit after expiration
serves the previous result while refreshing in the background. Failed refreshes
leave that result intact; a valid empty shelf replaces it with an empty state.
This requires hosting with persistent Next.js Data Cache support. If the cache is
lost and Goodreads is unavailable, the card links to the profile instead.

Run `yarn test:goodreads` to check parsing, selection, and upstream errors.
Refresh failures are logged server-side as `Goodreads refresh failed`.

## Substack newsletter

`/blog` uses Substack's native signup iframe and displays the latest posts from
the publication's public RSS feed at `https://leira.substack.com`.
`SUBSTACK_URL` in `constants/substack.ts` controls the signup form, RSS link,
archive link, and post source together. No Substack API key is needed.

The posts section renders at request time so a build-time outage cannot bake
the unavailable message into the cached blog page. Validated posts are cached
for one hour using the Next.js Data Cache. Failed
refreshes retain the previous cached result. If no cached result is available,
the page links readers to Substack. RSS can contain only recent posts, so “View
all posts” opens the full Substack archive. Existing `/blog/[slug]` articles
remain available at their original URLs.
Feed failures are logged server-side as `Substack refresh failed`.

Run `npm run test:substack` to check feed parsing and upstream failures.

## File-backed legacy articles

Authored Markdown lives in `content/posts`. The filename (without `.md`) is the
public `/blog/<filename>` route. Preserve filenames when editing existing posts.
YAML frontmatter supports title, summary, publishDate, image, tags, and slug;
the historical slug field is retained in files but does not override route identity.
Dates remain display strings. `draft: true` keeps a file out of public routes,
tags and the sitemap. Invalid frontmatter fails visibly rather than disappearing.

Edit these files in Git and deploy normally. `yarn dev` and `yarn build` need no
Tina generation or credentials. `/blog` still uses the unchanged Substack feed.
The legacy `/api/tina/tags` URL remains as a file-backed compatibility endpoint.
The old Tina `/admin` UI and media-upload handler are removed. Existing hosted
images remain untouched and their image origins stay allowed. No hosted Tina
project, credentials or provider configuration are deleted by this change.

Markdown/GFM renders as text and safe links, images, lists, tables and code blocks.
Raw HTML/MDX is not executed. Custom interactive embeds require an explicit,
reviewed component instead of enabling arbitrary HTML. Run `yarn test:posts`
and `node --test tests/*.test.cjs` for parser, routing and existing regressions.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Amplify build

Amplify should install with Yarn Classic (`yarn install --frozen-lockfile`), run `yarn build`, and publish the Next.js SSR output from `.next`. The build does not need a Resend key; the contact endpoint still needs `RESEND_KEY` in the server runtime to send email. Without it, the endpoint returns a temporary-unavailable response.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

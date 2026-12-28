# Kaw — Portfolio

Personal site built with Next.js 16 (App Router, Cache Components), Tailwind CSS v4 and MongoDB.

- **Projects** are pulled live from the GitHub API on the server and cached for an hour (`src/lib/github.ts`). Also exposed as JSON at `/api/projects`.
- **Contact form** is a Server Action (`src/app/actions.ts`) that validates input with Zod and stores messages in the `messages` collection.
- All personal content lives in `src/lib/site.ts`.

## Setup

```bash
cp .env.example .env.local   # then fill in MONGODB_URI
npm install
npm run dev
```

On Vercel, add the same variables under Project → Settings → Environment Variables.

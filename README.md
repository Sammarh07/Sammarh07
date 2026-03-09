# Aim n Launch Website

Fast, mobile-first business website built with Next.js App Router, TypeScript, and Tailwind CSS.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Edit Site Content (Single File)

All editable business text and structured content is centralized in:

- `src/content.ts`

Update this file to edit:

- Business name, phone, email
- Navigation labels
- Home/About/Services/Contact page text
- Services and pricing package data
- SEO titles and descriptions

## Deploy to Vercel

1. Push this project to a Git repository (GitHub, GitLab, or Bitbucket).
2. Sign in to Vercel and import the repository.
3. Keep defaults for a Next.js project.
4. Click Deploy.

Vercel will build and host the site with automatic deployments for future pushes.

## Project Structure

- `app/` - App Router pages, layout, and SEO route handlers (`robots`, `sitemap`)
- `src/components/` - Reusable UI components
- `src/content.ts` - All editable site content
- `public/` - Static assets (includes placeholder image)
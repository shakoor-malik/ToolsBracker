<!-- BEGIN:nextjs-agent-rules -->
# Next.js 16 — Read Before Writing Code

This is Next.js **16.x** — not 14 or 15. APIs differ from your training data.

## Critical differences to check before coding

- `params` in `page.tsx`, `layout.tsx`, and `generateMetadata` is a **Promise** — always `await params`
  ```tsx
  export default async function Page({ params }: { params: Promise<{ tool: string }> }) {
    const { tool } = await params
  }
  ```
- `generateMetadata` is an async function receiving `{ params: Promise<...> }`
- Use `generateStaticParams` to pre-render dynamic routes at build time
- Read `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/dynamic-routes.md` if unsure about routing
- Read `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md` before writing metadata

## App Router conventions
- Server Components by default — add `'use client'` only when using state, effects, or browser APIs
- `dynamic()` from `next/dynamic` with `{ ssr: false }` for all interactive tool components
- `notFound()` from `next/navigation` to trigger 404
- `Link` from `next/link` for internal navigation
- `useRouter` from `next/navigation` (not `next/router`)

## What to always read first
Before making any change, read `node_modules/next/dist/docs/` for the relevant feature.
Heed deprecation notices — APIs that worked in 14/15 may be changed or removed.
<!-- END:nextjs-agent-rules -->

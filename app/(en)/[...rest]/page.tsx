import { notFound } from 'next/navigation'

// Catch-all for multi-segment URLs no other route matches (e.g. /foo/bar).
// Routes them into the styled not-found boundary instead of the framework
// default 404.
export default function CatchAllNotFound() {
  notFound()
}

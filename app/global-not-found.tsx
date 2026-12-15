import './globals.css'
import type { Metadata } from 'next'

// Global 404 for every unknown address. It sits outside the language layout, so it is English only and uses plain links.
export const metadata: Metadata = {
  title: 'Page not found | Plot Ledge',
  robots: { index: false, follow: true },
}

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
          <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
          <p className="mt-4 text-muted-foreground">This page does not exist or has moved. Try one of these instead.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/" className="inline-flex min-h-11 items-center rounded-full bg-amber-400 px-5 text-sm font-semibold text-emerald-950">Home</a>
            <a href="/guides" className="inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-semibold">Guides</a>
          </div>
        </main>
      </body>
    </html>
  )
}

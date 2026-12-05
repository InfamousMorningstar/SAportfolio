import type { Metadata } from 'next';
import Link from 'next/link';

/*
 * Replaces Next's unstyled default, which offered no way back into the site
 * and rendered a second <title>. Next adds `noindex` to this page itself.
 */
export const metadata: Metadata = {
  title: 'Page not found — Salman Ahmad',
};

const ROUTES = [
  { href: '/', label: 'Home' },
  { href: '/work/', label: 'Engineering case studies' },
  { href: '/blog/', label: 'Write-ups' },
  { href: '/incidents/', label: 'Incident log' },
  { href: '/resume/', label: 'Resume' },
];

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto px-6 py-24 w-full">
        <div className="font-mono text-xs text-accent tracking-widest mb-3">HTTP 404</div>
        <h1 className="text-4xl md:text-7xl font-black tracking-tighter text-foreground mb-6">
          NOTHING ON
          <br />
          <span className="text-muted-soft">THIS ROUTE</span>
        </h1>
        <p className="text-lg text-muted max-w-2xl leading-relaxed mb-10">
          The link may be old or mistyped. Everything on the site is one of these:
        </p>
        <ul className="space-y-3 font-mono text-sm">
          {ROUTES.map((route) => (
            <li key={route.href}>
              <Link
                href={route.href}
                className="inline-flex items-center gap-3 text-accent hover:text-accent2 transition-colors"
              >
                <span aria-hidden>&rarr;</span> {route.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

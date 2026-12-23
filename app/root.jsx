import { MobileMenu } from './layouts/navbar/mobile-menu';
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useFetcher,
  useLoaderData,
  useRouteError,
  isRouteErrorResponse,
} from '@remix-run/react';
import { createCookieSessionStorage, json } from '@remix-run/cloudflare';
import { Icon } from '~/components/icon';
import config from './config.json';
import './portfolio.css';

export const links = () => [
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'manifest', href: '/manifest.json' },
  ...['dm-sans-latin-wght-normal'].map(font => ({
    rel: 'preload',
    href: '/fonts/' + font + '.woff2',
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  })),
];

export async function loader({ request, context }) {
  const { getSession } = createCookieSessionStorage({
    cookie: { name: '__session', secrets: [context.cloudflare.env.SESSION_SECRET || ' '] },
  });
  const session = await getSession(request.headers.get('Cookie'));
  return json({
    theme: session.get('theme') === 'light' ? 'light' : 'dark',
    canonical: config.url + (new URL(request.url).pathname.replace(/\/$/, '') || '/'),
  });
}

function Document({ theme, canonical, children }) {
  return (
    <html lang="en" data-theme={theme}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content={theme === 'dark' ? '#0b0d12' : '#faf9f5'} />
        <Meta />
        <Links />
        {canonical && <link rel="canonical" href={canonical} />}
        {canonical && <meta property="og:url" content={canonical} />}
      </head>
      <body id="top">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const data = useLoaderData();
  const fetcher = useFetcher();
  const theme = fetcher.formData?.get('theme') || data.theme;
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <Document theme={theme} canonical={data.canonical}>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <header className="rail">
        <a className="brand" href="/" aria-label="Oluwatosin Afolabi home">
          <svg
            width="54"
            height="40"
            viewBox="0 0 60 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="4.5"
            aria-hidden="true"
          >
            <circle cx="18" cy="21" r="15" />
            <path d="M24 37 40 4l16 33M30 27h21" />
          </svg>
        </a>
        <nav>
          <a href="/#project-1">Projects</a>
          <a href="/#details">Details</a>
          <a href="/articles">Articles</a>
          <a href="/contact">Contact</a>
        </nav>
        <div className="social">
          <a aria-label="GitHub" href={'https://github.com/' + config.github}>
            <Icon icon="github" />
          </a>
          <a aria-label="LinkedIn" href={'https://linkedin.com/in/' + config.linkedin}>
            <Icon icon="linkedin" />
          </a>
        </div>
        <fetcher.Form method="post" action="/api/set-theme">
          <button name="theme" value={next} aria-label={'Switch to ' + next + ' theme'}>
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
              />
              <path fill="currentColor" d="M12 3a9 9 0 010 18Z" />
            </svg>
          </button>
        </fetcher.Form>
        <MobileMenu />
      </header>
      <main id="main-content" className="wrap">
        <Outlet />
      </main>
      <footer className="wrap">
        <span>© {new Date().getUTCFullYear()} Oluwatosin Afolabi</span>
        <a href={'https://github.com/' + config.github}>GitHub ↗</a>
        <a href={'https://linkedin.com/in/' + config.linkedin}>LinkedIn ↗</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </Document>
  );
}
export function ErrorBoundary() {
  const error = useRouteError();
  return (
    <Document theme="light">
      <main className="wrap page">
        <h1>
          {isRouteErrorResponse(error) && error.status === 404
            ? 'Page not found'
            : 'Something went wrong'}
        </h1>
        <a href="/">← Return home</a>
      </main>
    </Document>
  );
}

import Link from 'next/link';
import { BRAND_NAME, DEFAULT_LOCALE } from '@/i18n/config';

export default function RootNotFound() {
  return (
    <html lang={DEFAULT_LOCALE} dir="ltr">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          backgroundColor: '#f3f6f4',
          color: '#141e17',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ textAlign: 'center', padding: '24px' }}>
          <h1 style={{ margin: '0 0 8px', fontSize: '1.75rem' }}>{BRAND_NAME}</h1>
          <p style={{ margin: '0 0 16px', color: '#4a5b50' }}>
            That page could not be found.
          </p>
          <Link
            href={`/${DEFAULT_LOCALE}`}
            style={{
              display: 'inline-block',
              padding: '10px 18px',
              borderRadius: '8px',
              backgroundColor: '#19754b',
              color: '#ffffff',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Browse Guides
          </Link>
        </div>
      </body>
    </html>
  );
}

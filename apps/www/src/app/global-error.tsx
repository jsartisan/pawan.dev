'use client';

/**
 * Global error boundary — catches uncaught render errors that escape the root
 * layout, so it emits its own <html>/<body>. Shows a plain, friendly page with
 * a Reload action. No third-party reporting is wired in; `next dev` keeps
 * Next's own error overlay for development.
 */
export default function GlobalError() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#fff',
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 343,
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            textAlign: 'center',
          }}
        >
          <h1 style={{ color: '#171717', fontSize: 16, fontWeight: 500 }}>
            Something went wrong
          </h1>
          <p
            style={{
              color: '#737373',
              fontSize: 14,
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            An unexpected error occurred. Please reload the page to continue.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              minHeight: 36,
              padding: '8px 16px',
              borderRadius: 8,
              background: '#E15615',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}

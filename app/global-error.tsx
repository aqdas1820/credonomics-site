'use client'

// global-error replaces the root layout, so the global stylesheets imported
// there (globals.css / midnight.css) never load on this page and the
// cn-system-* classes would render unstyled. Keep the critical styles
// inline and self-contained instead of importing the full global CSS into
// the error boundary. Dark-first to match the site default, with a light
// variant for prefers-color-scheme.
const criticalStyles = `
  *{box-sizing:border-box}
  body{margin:0;background:#080f1e;color:#f2f7ff;font-family:Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
  .cn-system-page{width:min(100% - 32px,1180px);min-height:100dvh;margin:0 auto;display:grid;place-items:center;padding:72px 0}
  .cn-system-card{width:min(100%,760px);padding:clamp(24px,5vw,54px);border:1px solid #2a3b55;border-radius:22px;background:radial-gradient(circle at 100% 0%,rgba(53,208,234,.08),transparent 38%),#111d30;box-shadow:0 30px 90px rgba(0,0,0,.30)}
  .cn-system-code{display:inline-flex;padding:7px 10px;border:1px solid rgba(53,208,234,.35);border-radius:999px;color:#35d0ea;background:rgba(53,208,234,.08);font-size:11px;font-weight:900;letter-spacing:.1em;text-transform:uppercase}
  .cn-system-eyebrow{margin:26px 0 9px;color:#35d0ea;font-size:11px;font-weight:900;letter-spacing:.11em;text-transform:uppercase}
  .cn-system-card h1{max-width:680px;margin:0;color:#f2f7ff;font-size:clamp(34px,6vw,58px);line-height:1.02;letter-spacing:-.045em}
  .cn-system-copy{max-width:650px;margin:18px 0 0;color:#a6b7cd;font-size:16px;line-height:1.7}
  .cn-system-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:28px}
  .cn-system-primary,.cn-system-secondary{min-height:45px;display:inline-flex;align-items:center;justify-content:center;padding:0 15px;border-radius:10px;font-size:13px;font-weight:850;text-decoration:none;cursor:pointer;font:inherit}
  .cn-system-primary{color:#080f1e;border:1px solid #35d0ea;background:#35d0ea}
  .cn-system-secondary{color:#f2f7ff;border:1px solid #2a3b55;background:#18283e}
  .cn-system-primary:focus-visible,.cn-system-secondary:focus-visible{outline:3px solid #35d0ea;outline-offset:3px}
  @media (prefers-color-scheme:light){
    body{background:#f8fafd;color:#142338}
    .cn-system-card{border-color:#dae4f1;background:radial-gradient(circle at 100% 0%,rgba(7,107,130,.07),transparent 38%),#ffffff;box-shadow:0 28px 90px rgba(13,31,48,.10)}
    .cn-system-code{border-color:rgba(7,107,130,.35);color:#076b82;background:rgba(7,107,130,.07)}
    .cn-system-eyebrow{color:#076b82}
    .cn-system-card h1{color:#142338}
    .cn-system-copy{color:#496077}
    .cn-system-primary{color:#ffffff;border-color:#076b82;background:#076b82}
    .cn-system-secondary{color:#142338;border-color:#dae4f1;background:#ffffff}
    .cn-system-primary:focus-visible,.cn-system-secondary:focus-visible{outline-color:#076b82}
  }
  @media(max-width:620px){
    .cn-system-page{width:min(100% - 22px,1180px);padding:44px 0}
    .cn-system-card{padding:24px 18px;border-radius:16px}
    .cn-system-copy{font-size:15px}
    .cn-system-actions{display:grid}
    .cn-system-primary,.cn-system-secondary{width:100%}
  }
`

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body>
        <style>{criticalStyles}</style>
        <main className="cn-system-page">
          <div className="cn-system-card">
            <span className="cn-system-code">System</span>
            <p className="cn-system-eyebrow">CredoNomics</p>
            <h1>The application could not finish loading.</h1>
            <p className="cn-system-copy">
              Please retry. If the issue continues, return to the homepage and
              try the section again.
            </p>
            <div className="cn-system-actions">
              <button className="cn-system-primary" type="button" onClick={reset}>
                Retry
              </button>
              <a className="cn-system-secondary" href="/">
                Home
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auto_Logic  | אוטומציות -AI לעסקים",
  description: "פתרונות אוטומציה ובינה מלאכותית לחיסכון בזמן והגדלת הרווחיות",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className="min-h-screen antialiased layout-with-footer">
        <header className="site-header">
          <div className="header-spacer" />
          <a href="/" className="logo-link" aria-label="Auto Logic - דף הבית">
            <img src="/logo.png" alt="Auto Logic" className="site-logo" />
          </a>
        </header>
        {children}
        <footer className="site-footer">
          <p className="footer-text">
            <span className="footer-item">
              <span className="footer-icon" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </span>
              0533135530
            </span>
            <span className="footer-sep">|</span>
            <span className="footer-item">
              <span className="footer-icon" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </span>
              riki2061@gmail.com
            </span>
          </p>
        </footer>
      </body>
    </html>
  );
}

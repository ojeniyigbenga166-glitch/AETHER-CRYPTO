import './Footer.css';

const NAV_LINKS = [
  { label: 'Terms of Service',   href: '#' },
  { label: 'Privacy Policy',     href: '#' },
  { label: 'Security Audit',     href: '#' },
  { label: 'API Documentation',  href: '#' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      {/* Background image + overlay */}
      <div className="footer-bg">
        <img src="/footer-bg.png" alt="" className="footer-bg-img" />
        <div className="footer-bg-overlay" />
      </div>

      {/* Top separator line */}
      <div className="footer-sep" />

      <div className="footer-inner">
        {/* ── Brand ── */}
        <div className="footer-brand">
          <span className="footer-logo">AETHER CRYPTO</span>
          <p className="footer-copy">
            © {new Date().getFullYear()} Aether Institutional. Secured by Encryption.
          </p>
        </div>

        {/* ── Nav links ── */}
        <nav className="footer-nav" aria-label="Footer navigation">
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href} className="footer-link">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <Link className="brand brand-footer" href="/" aria-label="Home">
          <img
            className="brand-logo brand-logo-footer"
            src="/assets/logo.png"
            alt="Unique Tender Services"
          />
        </Link>
        <p className="footer-tagline">
          Practical guidance for a clearer tender journey.
        </p>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link href="/">Home</Link>
          <Link href="/about">About us</Link>
          <Link href="/services">Services</Link>
          <Link href="/certifications">Certifications</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <a className="footer-top" href="#main">
          BACK TO TOP <span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Unique Tender Services. All rights
          reserved.
        </span>
        <span>BHILAI, CHHATTISGARH · INDIA</span>
      </div>
    </footer>
  );
}

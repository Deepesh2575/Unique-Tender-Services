import Image from "next/image";
import Link from "next/link";
import SiteLayout from "../components/site-layout";

const pages = [
  {
    href: "/about",
    number: "01",
    title: "About us",
    text: "Meet your trusted partner for tender and procurement guidance.",
  },
  {
    href: "/services",
    number: "02",
    title: "Our services",
    text: "Explore GeM, tender discovery, bid management, and more.",
  },
  {
    href: "/certifications",
    number: "03",
    title: "Certifications",
    text: "Find support for business certificates and registrations.",
  },
];

export default function HomePage() {
  return (
    <SiteLayout>
      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                PUBLIC PROCUREMENT SUPPORT · BHILAI
              </p>
              <p className="hero-index">GeM / TENDER SERVICES — 01</p>
              <h1 id="hero-title">
                Turn tender
                <br />
                complexity into
                <br />
                <em>clear action.</em>
              </h1>
              <p className="hero-description">
                Welcome to Unique Tender Services. With experience in tender
                consultation, we provide strategic advice, tailored solutions,
                and hands-on support to help businesses pursue the contracts
                they deserve.
              </p>
              <div className="hero-actions">
                <Link className="button button-gold" href="/contact">
                  Talk to a consultant <span aria-hidden="true">↗</span>
                </Link>
                <Link className="hero-text-link" href="/services">
                  Explore what we do <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="hero-proofline" aria-label="Key support areas">
                <span><i aria-hidden="true">✓</i> GeM support</span>
                <span><i aria-hidden="true">✓</i> Tender information</span>
                <span><i aria-hidden="true">✓</i> Bid preparation</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-visual-backdrop" aria-hidden="true" />
              <div className="hero-photo">
                <Image
                  src="/assets/tender-team.jpeg"
                  alt="Business professionals meeting beneath a GeM e-Marketplace banner"
                  fill
                  priority
                  sizes="(max-width: 760px) 100vw, 48vw"
                />
                <span className="photo-caption">
                  UNIQUE TENDER SERVICES <i>·</i> BHILAI, INDIA
                </span>
              </div>
              <div className="hero-seal" aria-label="Tender support from Bhilai">
                <span>LOCAL</span>
                <strong>Know<br />the next<br />step.</strong>
                <i>GeM · TENDERS</i>
              </div>
              <div className="hero-flow-card">
                <div className="flow-card-heading">
                  <span>YOUR TENDER JOURNEY</span>
                  <span>01 — 03</span>
                </div>
                <div className="flow-steps" aria-label="Discover, prepare, submit">
                  <span><i />Discover</span>
                  <b aria-hidden="true" />
                  <span><i />Prepare</span>
                  <b aria-hidden="true" />
                  <span><i />Submit</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="container hero-bottom-inner">
              <span>UNIQUE TENDER SERVICES</span>
              <span>BHILAI <i>·</i> CHHATTISGARH <i>·</i> INDIA</span>
            </div>
          </div>
        </section>

        <section className="home-pages section-space">
          <div className="container">
            <div className="home-pages-heading">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                HOW CAN WE HELP?
              </p>
              <h2>Explore Unique Tender Services.</h2>
            </div>
            <div className="home-pages-grid">
              {pages.map((page) => (
                <Link className="home-page-card" href={page.href} key={page.href}>
                  <span>{page.number}</span>
                  <h3>{page.title}</h3>
                  <p>{page.text}</p>
                  <b aria-hidden="true">↗</b>
                </Link>
              ))}
            </div>
            <div className="home-contact-cta">
              <p>Ready to discuss an opportunity?</p>
              <Link className="button button-gold" href="/contact">
                Contact our team <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}

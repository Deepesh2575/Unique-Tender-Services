import Image from "next/image";
import ConsultationForm from "../components/consultation-form";
import ScrollReveal from "../components/scroll-reveal";
import SiteHeader from "../components/site-header";

const services = [
  {
    number: "01",
    icon: "gem",
    title: "GeM portal support",
    description:
      "Seller registration, catalogue setup, brand approval, and OEM or vendor assessment guidance.",
  },
  {
    number: "02",
    icon: "search",
    title: "Tender discovery",
    description:
      "Find relevant opportunities and understand the key dates, eligibility, and documentation.",
  },
  {
    number: "03",
    icon: "document",
    title: "Bid management",
    description:
      "Organise bid documents, address tender criteria, and prepare a clear response for submission.",
  },
  {
    number: "04",
    icon: "catalogue",
    title: "Catalogue management",
    description:
      "Present product details and listings clearly across your GeM catalogue.",
  },
  {
    number: "05",
    icon: "shield",
    title: "Compliance & advisory",
    description:
      "Work through required documents, declarations, and technical or commercial criteria.",
  },
  {
    number: "06",
    icon: "web",
    title: "Web development",
    description:
      "Build a clear digital presence with practical website design and development support.",
  },
];

const iconShapes = {
  gem: (
    <>
      <path d="M4.5 10 8 5h8l3.5 5-7.5 10L4.5 10Z" />
      <path d="M4.5 10h15M8 5l4 15 4-15M8 5l-3.5 5M16 5l3.5 5" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5M8 10.5h5" />
    </>
  ),
  document: (
    <>
      <path d="M7 3.5h7l4 4v13H7v-17Z" />
      <path d="M14 3.5v5h4M10 12h5M10 16h5" />
    </>
  ),
  catalogue: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1" />
      <rect x="13" y="4" width="7" height="7" rx="1" />
      <rect x="4" y="13" width="7" height="7" rx="1" />
      <rect x="13" y="13" width="7" height="7" rx="1" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 19 6v5.5c0 4.3-2.8 7.5-7 9-4.2-1.5-7-4.7-7-9V6l7-2.5Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  web: (
    <>
      <rect x="3.5" y="4" width="17" height="13" rx="1.5" />
      <path d="M8 21h8M12 17v4M7 8h10M7 11h6" />
    </>
  ),
};

function ServiceIcon({ name }) {
  return (
    <svg
      aria-hidden="true"
      className="service-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconShapes[name]}
    </svg>
  );
}

const processSteps = [
  {
    number: "01",
    title: "Start with your business",
    text: "Share what you offer and where you are in the tender process.",
  },
  {
    number: "02",
    title: "Make sense of the brief",
    text: "Review eligibility, timelines, documents, and the details behind an opportunity.",
  },
  {
    number: "03",
    title: "Plan the response",
    text: "Get practical guidance as you organise your submission and next actions.",
  },
];

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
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
                GeM onboarding, tender discovery, and bid preparation—practical
                support to help your business take its next step.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#contact">
                  Talk to a consultant <span aria-hidden="true">↗</span>
                </a>
                <a className="hero-text-link" href="#services">
                  Explore what we do <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="hero-proofline" aria-label="Key support areas">
                <span>
                  <i aria-hidden="true">✓</i> GeM support
                </span>
                <span>
                  <i aria-hidden="true">✓</i> Tender information
                </span>
                <span>
                  <i aria-hidden="true">✓</i> Bid preparation
                </span>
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

        <section className="journey-ribbon" aria-label="Tender support stages">
          <div className="container ribbon-layout">
            <span className="ribbon-label">SUPPORT THROUGH THE JOURNEY</span>
            <div className="ribbon-stages">
              <span>Get set up</span><i aria-hidden="true">↗</i>
              <span>Find the opportunity</span><i aria-hidden="true">↗</i>
              <span>Prepare your response</span><i aria-hidden="true">↗</i>
              <span>Know your next step</span>
            </div>
          </div>
        </section>

        <section className="services section-space" id="services">
          <div className="container services-layout">
            <aside className="services-aside" id="about">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                SERVICES, BUILT AROUND YOU
              </p>
              <h2>
                One tender.
                <br />
                Many moving
                <br />
                <em>parts.</em>
              </h2>
              <p className="services-intro">
                Get help with the details at every stage—from setting up your
                GeM profile to preparing a careful bid response.
              </p>
              <div className="services-principles">
                <span><i>01</i> Understand the requirements</span>
                <span><i>02</i> Organise the details</span>
                <span><i>03</i> Plan the next action</span>
              </div>
              <a className="text-link" href="#process">
                How we work <span aria-hidden="true">↗</span>
              </a>
            </aside>

            <div className="service-grid">
              {services.map((service) => (
                <article
                  className={`service-card${service.number === "01" ? " service-featured" : ""}`}
                  key={service.number}
                >
                  <div className="service-card-top">
                    <ServiceIcon name={service.icon} />
                    <span className="service-number">{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a
                    className="text-link"
                    href="#contact"
                    aria-label={`Discuss ${service.title}`}
                  >
                    Discuss this service <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process section-space" id="process">
          <div className="container process-layout">
            <div className="process-intro reveal-on-scroll">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-mark" />
                A CLEARER WAY FORWARD
              </p>
              <h2>
                Good decisions
                <br />
                start with <em>clarity.</em>
              </h2>
              <p>
                Tender requirements can feel like a lot to navigate. We make
                the next steps easier to see, one conversation at a time.
              </p>
              <a className="button button-gold" href="#contact">
                Start a conversation <span aria-hidden="true">↗</span>
              </a>
              <span className="process-location">
                BASED IN BHILAI <i>·</i> SUPPORTING YOUR NEXT MOVE
              </span>
            </div>
            <div className="process-steps">
              {processSteps.map((step) => (
                <article
                  className="process-step reveal-on-scroll"
                  key={step.number}
                >
                  <span className="step-number">{step.number}</span>
                  <span className="step-line" aria-hidden="true" />
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                  <span className="step-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
            <span className="process-watermark" aria-hidden="true">UTS</span>
          </div>
        </section>

        <section className="contact section-space" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy reveal-on-scroll">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                START WITH A CONVERSATION
              </p>
              <h2>
                Have a tender
                <br />
                in <em>mind?</em>
              </h2>
              <p className="contact-intro">
                Tell us what you’re working on. We’ll help you understand what
                support could look like—starting with a straightforward
                conversation.
              </p>
              <div className="contact-details">
                <a href="tel:+917898341428">
                  <span aria-hidden="true">↗</span>
                  <span>
                    <small>CALL OUR TEAM</small>
                    <strong>+91 78983 41428</strong>
                  </span>
                </a>
                <a href="tel:+917898341486">
                  <span aria-hidden="true">↗</span>
                  <span>
                    <small>ALTERNATE NUMBER</small>
                    <strong>+91 78983 41486</strong>
                  </span>
                </a>
                <a href="mailto:uniquetenders0891@gmail.com">
                  <span aria-hidden="true">@</span>
                  <span>
                    <small>EMAIL US</small>
                    <strong>uniquetenders0891@gmail.com</strong>
                  </span>
                </a>
                <div className="contact-address">
                  <span aria-hidden="true">⌖</span>
                  <span>
                    <small>VISIT US</small>
                    <strong>
                      Pragati Nagar Road, near Hotel Samaira Inn,
                      <br />
                      Bhilai, Chhattisgarh 490006
                    </strong>
                  </span>
                </div>
              </div>
            </div>
            <ConsultationForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand brand-footer" href="#home">
            <span className="brand-symbol" aria-hidden="true">
              <svg viewBox="0 0 42 42" fill="none">
                <path d="M8 7h17l9 9v19H8V7Z" />
                <path d="M25 7v10h9M14 23h14M14 28h10" />
                <path d="m14 17 2.4 2.4 4.7-5" />
              </svg>
            </span>
            <span className="brand-name">
              UNIQUE TENDER <small>SERVICES</small>
            </span>
          </a>
          <p className="footer-tagline">
            Practical guidance for a clearer tender journey.
          </p>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#services">Services</a>
            <a href="#about">Our approach</a>
            <a href="#process">How it works</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="footer-top" href="#home">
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
      <ScrollReveal />
    </>
  );
}

import Image from "next/image";
import ConsultationForm from "../components/consultation-form";
import ScrollReveal from "../components/scroll-reveal";
import SiteHeader from "../components/site-header";

const services = [
  {
    number: "01",
    icon: "gem",
    title: "Gem Portal Registration",
    description:
      "Welcome to the GEM Portal, your gateway to accessing government e-marketplace services seamlessly and efficiently. Whether you are a buyer or a seller, the GEM Portal simplifies the procurement process, making it easier for you to do business with government departments.",
  },
  {
    number: "02",
    icon: "search",
    title: "Tender Information",
    description:
      "A Tender Information Service typically provides details about upcoming or ongoing procurement opportunities from various organizations. This service is designed to help businesses identify opportunities to bid for contracts.",
  },
  {
    number: "03",
    icon: "document",
    title: "Tender Bidding and Result",
    description:
      "Tender bidding is a competitive process through which organizations, businesses, or government entities solicit proposals from suppliers or contractors to undertake a specific project or provide goods and services. The results of a tender bidding process are usually made public to ensure transparency.",
  },
  {
    number: "04",
    icon: "catalogue",
    title: "Catalogue Management",
    description:
      "Tender Services involve submitting bids for contracts, typically for large-scale public or private sector projects. A comprehensive catalogue ensures that all products or services that a company offers are readily available for tender proposals.",
  },
  {
    number: "05",
    icon: "shield",
    title: "Vendor Assessment / OEM Panel Creation",
    description:
      "Vendor assessment and OEM panel creation are critical processes in tender services, helping organizations ensure they collaborate with reliable and competent suppliers. These processes are designed to evaluate and qualify vendors based on specific criteria before they are invited to participate in tenders.",
  },
  {
    number: "06",
    icon: "web",
    title: "Gem Brand Approval",
    description:
      "The approval of specific brands for supply or services under the Government e-Marketplace (GeM) portal in India. This platform is designed to facilitate procurement by government bodies, ensuring transparency, efficiency, and speed in the process.",
  },
  {
    number: "07",
    icon: "document",
    title: "Web Development Services",
    description:
      "In today's digital age, a strong online presence is crucial for the success of any business. Unique Tender Services specializes in practical web development solutions that look professional and function seamlessly.",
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

const certificationServices = [
  {
    title: "ISO Certificate",
    description:
      "ISO certification involves different pathways depending on whether the certification body is accredited by the International Accreditation Forum (IAF).",
  },
  {
    title: "UDYAM Certificate",
    description:
      "A government initiative in India designed to promote small and medium enterprises (SMEs) by providing businesses with a unique identification number and access to various benefits.",
  },
  {
    title: "Trademark Certificate",
    description:
      "Trademark certification is the process of legally registering a trademark to protect a brand, logo, or slogan associated with goods or services.",
  },
  {
    title: "Startup Certificate",
    description:
      "Recognition given to businesses that qualify as startups under specific government criteria. The Startup India initiative provides certification to encourage innovation.",
  },
  {
    title: "DSC Certificate",
    description:
      "A Digital Signature Certificate is an electronic document that serves as a secure digital identity for individuals or organizations for authenticated and secure digital transactions.",
  },
  {
    title: "CE Certificate",
    description:
      "A CE Certificate indicates that a product meets the safety, health, and environmental protection standards required for products sold within the European Economic Area.",
  },
  {
    title: "EN Certificate",
    description:
      "An EN Certificate indicates that a product conforms to European Norms set by the European Committee for Standardization or the European Committee.",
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
                Welcome to Unique Tenders Consultancy. With a wealth of experience
                in tender consultation, we specialize in strategic advice,
                tailored solutions, and hands-on support to help businesses secure
                the contracts they deserve.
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

        <section className="why section-space" id="why-us">
          <div className="container why-layout">
            <div className="why-heading">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                WHY CHOOSE US
              </p>
              <h2>Experience that helps you move forward.</h2>
            </div>
            <div className="why-grid">
              <article>
                <span>01</span>
                <h3>Expertise</h3>
                <p>
                  Our team has combined experience in procurement, tendering,
                  and bid management across various industries.
                </p>
              </article>
              <article>
                <span>02</span>
                <h3>Tailored Solution</h3>
                <p>
                  We offer personalized consultation services to fit your
                  specific business goals and tender requirements.
                </p>
              </article>
              <article>
                <span>03</span>
                <h3>Proven Success</h3>
                <p>
                  Our clients have won high-value contracts thanks to strategic
                  guidance and professional bid support.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="certifications section-space" id="certifications">
          <div className="container">
            <div className="certifications-heading">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                CERTIFICATION SERVICES
              </p>
              <h2>Credentials for your business.</h2>
              <p>
                Support for the certificates and registrations needed to build
                trust, qualify for opportunities, and grow with confidence.
              </p>
            </div>
            <div className="certification-grid">
              {certificationServices.map((service, index) => (
                <article key={service.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a className="text-link" href="#contact">
                    Know more <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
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
                Welcome to Unique Tender Services, your trusted partner in
                navigating the complex world of tenders and procurement. Get
                hands-on support at every stage—from GeM registration to preparing
                a careful bid response.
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
            <img
              className="brand-logo brand-logo-footer"
              src="/assets/logo.png"
              alt="Unique Tender Services"
            />
          </a>
          <p className="footer-tagline">
            Practical guidance for a clearer tender journey.
          </p>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#services">Services</a>
            <a href="#about">Our approach</a>
            <a href="#certifications">Certifications</a>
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

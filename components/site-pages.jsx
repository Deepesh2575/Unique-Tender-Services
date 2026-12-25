import Link from "next/link";
import ConsultationForm from "./consultation-form";

const serviceList = [
  {
    title: "GeM Portal Registration",
    description:
      "Get started on the Government e-Marketplace. We guide buyers and sellers through registration and the steps needed to do business with government departments.",
  },
  {
    title: "Tender Information",
    description:
      "Find upcoming and ongoing procurement opportunities, and understand the key dates, eligibility criteria, and documents needed to participate.",
  },
  {
    title: "Tender Bidding and Results",
    description:
      "Organise your proposal, prepare bid documents, and follow tender outcomes in a transparent and structured way.",
  },
  {
    title: "Catalogue Management",
    description:
      "Present products and services clearly in your catalogue so they are ready to include in tender proposals and GeM listings.",
  },
  {
    title: "Vendor Assessment / OEM Panel Creation",
    description:
      "Understand vendor assessment requirements and prepare for OEM panel creation and qualification processes.",
  },
  {
    title: "GeM Brand Approval",
    description:
      "Get guidance through GeM brand approval requirements for supplying products or services through the government marketplace.",
  },
  {
    title: "Web Development Services",
    description:
      "Build a professional online presence with a practical website designed to present your business and services clearly.",
  },
];

const certificationList = [
  {
    title: "ISO Certificate",
    description:
      "Guidance on ISO certification pathways, including understanding accredited and non-accredited certification bodies.",
  },
  {
    title: "UDYAM Certificate",
    description:
      "Udyam registration gives eligible small and medium enterprises a unique identification and access to government benefits.",
  },
  {
    title: "Trademark Certificate",
    description:
      "Register your brand, logo, or slogan to protect its use in connection with your goods and services.",
  },
  {
    title: "Startup Certificate",
    description:
      "Learn about recognition for eligible startups through the Startup India initiative and its criteria.",
  },
  {
    title: "DSC Certificate",
    description:
      "A Digital Signature Certificate provides a secure digital identity for signing and authenticating electronic documents.",
  },
  {
    title: "CE Certificate",
    description:
      "CE marking indicates that a product meets relevant European safety, health, and environmental requirements.",
  },
  {
    title: "EN Certificate",
    description:
      "European Norm (EN) standards specify requirements for products and services across different industries.",
  },
];

function PageIntro({ eyebrow, title, description }) {
  return (
    <section className="inner-page-intro">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-mark" />
          {eyebrow}
        </p>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="ABOUT UNIQUE TENDER SERVICES"
        title="Your trusted tender and procurement partner."
        description="With a wealth of experience in tender consultation, we provide strategic advice, tailored solutions, and hands-on support to help businesses pursue the contracts they deserve."
      />
      <section className="section-space">
        <div className="container inner-content-grid">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark" />
              WHY WORK WITH US
            </p>
            <h2>Experience that helps you move forward.</h2>
          </div>
          <div className="inner-benefits">
            <article>
              <span>01</span>
              <div>
                <h3>Expertise</h3>
                <p>
                  Our team brings experience in procurement, tendering, and bid
                  management across various industries.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Tailored solutions</h3>
                <p>
                  Get consultation shaped around your business goals and
                  specific tender requirements.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Practical support</h3>
                <p>
                  Work through opportunities, documents, and next steps with
                  clear, professional guidance.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="process section-space">
        <div className="container process-layout">
          <div className="process-intro">
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-mark" />
              HOW WE WORK
            </p>
            <h2>
              Good decisions
              <br />
              start with <em>clarity.</em>
            </h2>
            <p>
              We make tender requirements easier to navigate, one conversation
              at a time.
            </p>
            <Link className="button button-gold" href="/contact">
              Start a conversation <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="process-steps">
            <article className="process-step">
              <span className="step-number">01</span>
              <span className="step-line" aria-hidden="true" />
              <div>
                <h3>Start with your business</h3>
                <p>Share what you offer and where you are in the tender process.</p>
              </div>
            </article>
            <article className="process-step">
              <span className="step-number">02</span>
              <span className="step-line" aria-hidden="true" />
              <div>
                <h3>Make sense of the brief</h3>
                <p>Review eligibility, timelines, documents, and opportunity details.</p>
              </div>
            </article>
            <article className="process-step">
              <span className="step-number">03</span>
              <span className="step-line" aria-hidden="true" />
              <div>
                <h3>Plan the response</h3>
                <p>Organise your submission and determine practical next actions.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ServicesPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="SERVICES WE OFFER"
        title="Support for every step of your tender journey."
        description="From GeM registration and tender discovery to bid preparation, our services help you navigate public procurement with confidence."
      />
      <section className="section-space services">
        <div className="container inner-service-grid">
          {serviceList.map((service, index) => (
            <article className="inner-service-card" key={service.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <Link className="text-link" href="/contact">
                Discuss this service <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function CertificationsPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="CERTIFICATION SERVICES"
        title="Credentials for your business."
        description="Explore certification and registration support to help your business build trust and prepare for new opportunities."
      />
      <section className="section-space certifications">
        <div className="container inner-service-grid">
          {certificationList.map((service, index) => (
            <article className="inner-service-card" key={service.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <Link className="text-link" href="/contact">
                Know more <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function ContactPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="GET IN TOUCH"
        title="Let's talk about your next tender."
        description="Tell us what you are working on. Our team can help you understand what support might look like."
      />
      <section className="section-space contact">
        <div className="container contact-layout">
          <div className="contact-copy">
            <h2>
              Have a tender
              <br />
              in <em>mind?</em>
            </h2>
            <p className="contact-intro">
              Reach out to discuss GeM, tender information, bid support, or
              certification services.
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
  );
}

"use client";

import { useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "Our approach" },
  { href: "#process", label: "How it works" },
  { href: "#contact", label: "Contact" },
];

function BrandMark() {
  return (
    <span className="brand-symbol" aria-hidden="true">
      <svg viewBox="0 0 42 42" fill="none">
        <path d="M8 7h17l9 9v19H8V7Z" />
        <path d="M25 7v10h9M14 23h14M14 28h10" />
        <path d="m14 17 2.4 2.4 4.7-5" />
      </svg>
    </span>
  );
}

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>Bhilai, Chhattisgarh, India</span>
          <div>
            <a href="tel:+917898341428">+91 78983 41428</a>
            <a href="mailto:uniquetenders0891@gmail.com">Email us ↗</a>
          </div>
        </div>
      </div>
      <div className="nav-shell">
        <div className="container nav-wrap">
          <a
            className="brand"
            href="#home"
            aria-label="Unique Tender Services home"
            onClick={closeMenu}
          >
            <BrandMark />
            <span className="brand-name">
              UNIQUE TENDER <small>SERVICES</small>
            </span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={isOpen}
            aria-controls="primary-nav"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav
            className={`primary-nav${isOpen ? " is-open" : ""}`}
            id="primary-nav"
            aria-label="Main navigation"
          >
            {links.map((link) => (
              <a href={link.href} key={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <a
              className="nav-call"
              href="tel:+917898341428"
              onClick={closeMenu}
            >
              Talk to a consultant <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

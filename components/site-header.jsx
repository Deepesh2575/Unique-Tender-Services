"use client";

import { useState } from "react";
import WebsiteLanguageToggle from "./website-language-toggle";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "Our approach" },
  { href: "#certifications", label: "Certifications" },
  { href: "#process", label: "How it works" },
  { href: "#contact", label: "Contact" },
];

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
            <WebsiteLanguageToggle />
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
            <img
              className="brand-logo"
              src="/assets/logo.png"
              alt="Unique Tender Services"
            />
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

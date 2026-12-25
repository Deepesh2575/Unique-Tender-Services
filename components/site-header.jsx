"use client";

import { useState } from "react";
import Link from "next/link";
import WebsiteLanguageToggle from "./website-language-toggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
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
          <Link
            className="brand"
            href="/"
            aria-label="Unique Tender Services home"
            onClick={closeMenu}
          >
            <img
              className="brand-logo"
              src="/assets/logo.png"
              alt="Unique Tender Services"
            />
          </Link>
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
              <Link href={link.href} key={link.href} onClick={closeMenu}>
                {link.label}
              </Link>
            ))}
            <Link
              className="nav-call"
              href="/contact"
              onClick={closeMenu}
            >
              Get in touch <span aria-hidden="true">↗</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

import ScrollReveal from "./scroll-reveal";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";

export default function SiteLayout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}

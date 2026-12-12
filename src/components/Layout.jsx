import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { CONTACT, LINKS, SOCIALS } from "../data.js";
import { ExternalLink, Icon, useReveal } from "./ui.jsx";

const NAV = [
  {
    label: "Georgify",
    items: [
      { label: "Georgify app", to: "/georgify" },
      { label: "Word of the Day", to: "/georgify#word" },
      { label: "Plans & pricing", to: "/georgify#plans" },
      { label: "Open web app ↗", href: LINKS.webApp },
    ],
  },
  {
    label: "Bee'Scholar",
    items: [
      { label: "About Bee'Scholar", to: "/beescholar" },
      { label: "Conferences", to: "/beescholar#conferences" },
    ],
  },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Partners", to: "/partners" },
  {
    label: "Recognition",
    items: [
      { label: "International Certifications", to: "/#certifications" },
      { label: "PJC Bridge (Japanese)", to: "/#pjc" },
    ],
  },
  { label: "Contact", to: "/contact" },
];

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="BEEASY home">
      <img src="/img/logo.jpg" alt="" width="44" height="44" />
      <span>BE<b>EASY</b></span>
    </Link>
  );
}

function NavItem({ item, link }) {
  return item.href
    ? <ExternalLink href={item.href}>{item.label}</ExternalLink>
    : link(item);
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  // Close menus whenever the route changes
  useEffect(() => { setMenuOpen(false); setOpenDropdown(null); }, [pathname, hash]);

  useEffect(() => {
    // Start the mobile menu panel right under the header, wherever it currently sits
    if (menuOpen) {
      const bottom = document.querySelector(".header")?.getBoundingClientRect().bottom ?? 76;
      document.documentElement.style.setProperty("--nav-top", `${Math.round(bottom)}px`);
    }
    document.body.classList.toggle("menu-open", menuOpen);
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const onKey = (e) => { if (e.key === "Escape") { setOpenDropdown(null); setMenuOpen(false); } };
    const onClick = () => setOpenDropdown(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header__inner">
        <Brand />
        <nav className="nav" aria-label="Main">
          <ul>
            {NAV.map((item) =>
              item.items ? (
                <li key={item.label} className={`has-dropdown ${openDropdown === item.label ? "open" : ""}`}>
                  <button
                    className="nav__toggle"
                    aria-expanded={openDropdown === item.label}
                    onClick={(e) => { e.stopPropagation(); setOpenDropdown((cur) => (cur === item.label ? null : item.label)); }}
                  >
                    {item.label} {Icon.chev}
                  </button>
                  <ul className="dropdown">
                    {item.items.map((sub) => (
                      <li key={sub.label}>
                        <NavItem item={sub} link={(s) => <Link to={s.to}>{s.label}</Link>} />
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.label}><NavLink className="nav__link" to={item.to}>{item.label}</NavLink></li>
              )
            )}
          </ul>
          <div className="header__cta">
            <ExternalLink className="btn btn--outline btn--sm" href={LINKS.exam}>Exam platform</ExternalLink>
            <Link className="btn btn--primary btn--sm" to="/georgify">Get Georgify</Link>
          </div>
        </nav>
        <button
          className="burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Brand />
            <p>Center of education and culture in Batumi, Georgia. Explore. Learn. Be. Easy.</p>
            <div className="socials">
              {SOCIALS.map((s) => (
                <ExternalLink key={s.name} href={s.href} aria-label={s.name}>{Icon[s.name]}</ExternalLink>
              ))}
            </div>
          </div>
          <div>
            <h3>Explore</h3>
            <ul>
              <li><Link to="/georgify">Georgify</Link></li>
              <li><Link to="/beescholar">Bee'Scholar</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/partners">Partners</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><ExternalLink href={LINKS.exam}>Examination Platform</ExternalLink></li>
            </ul>
          </div>
          <div>
            <h3>Hours</h3>
            <ul>
              <li>Monday – Friday</li>
              <li className="gold">09:00 – 18:00</li>
              <li>Saturday – Sunday</li>
              <li>Closed</li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li>{CONTACT.addressLines[0]}<br />{CONTACT.addressLines[1]}</li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              {CONTACT.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`}>{p.label}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} BEEASY LLC. All rights reserved.</span>
          <span>Made in Batumi, Georgia</span>
        </div>
      </div>
    </footer>
  );
}

/** Scroll to top on page change, or to the #section in the URL. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useReveal(pathname);
  useEffect(() => {
    if (hash) {
      // wait a frame so the new page has rendered
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }));
    } else {
      // "instant" overrides the smooth scrolling set in CSS, so a new page starts at the top
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);
  return null;
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button className={`to-top ${show ? "show" : ""}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      {Icon.up}
    </button>
  );
}

export default function Layout() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="topbar">
        <div className="container">
          <span>New: BEEASY is now an official PJC Bridge Japanese examination venue.</span>
          <ExternalLink href={LINKS.pjcInterest}>Show interest {Icon.arrow}</ExternalLink>
        </div>
      </div>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
      <BackToTop />
      <ScrollManager />
    </>
  );
}

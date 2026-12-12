import { createElement, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ALPHABET, CONTACT, LINKS, WORDS } from "../data.js";

/** Plain wrapper kept for structure; content is always visible. */
export function Reveal({ as = "div", delay, className = "", children, ...rest }) {
  return createElement(as, { className: `reveal ${className}`.trim(), ...rest }, children);
}

/** Sets document title and meta description for a page. */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}

/** Light header used on inner pages, with an optional image on the right. */
export function PageHero({ crumb, title, lead, image, imageAlt = "", children }) {
  const text = (
    <div>
      <p className="crumbs"><Link to="/">Home</Link> / {crumb}</p>
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
  return (
    <section className="page-hero">
      <div className={`container ${image ? "page-hero__grid" : ""}`}>
        {text}
        {image && <div className="page-hero__media"><img src={image} alt={imageAlt} /></div>}
      </div>
    </section>
  );
}

export function SectionHead({ title, lead, center }) {
  return (
    <div className={`section-head ${center ? "section-head--center" : ""}`}>
      <h2>{title}</h2>
      {lead && <p className="lead" style={center ? { marginInline: "auto" } : undefined}>{lead}</p>}
    </div>
  );
}

export function ExternalLink({ href, children, ...rest }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}

export function StoreButtons({ light = false }) {
  const cls = `store ${light ? "store--light" : ""}`;
  return (
    <div className="btn-row">
      <ExternalLink className={cls} href={LINKS.appStore} aria-label="Download Georgify on the App Store">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.6 1.3-.1 1.7-.8 3.3-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.2-1.3 3-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.4-.9-2.4-4.1zM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.2.7-2.9 1.6-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z" /></svg>
        <span><small>Download on the</small><b>App Store</b></span>
      </ExternalLink>
      <ExternalLink className={cls} href={LINKS.play} aria-label="Get Georgify on Google Play">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 2.5v19c0 .4.4.6.7.4L15 12 4.7 2.1c-.3-.2-.7 0-.7.4zM16.5 13.5l-2-1.5 2-1.5 3.6 2c.5.3.5 1 0 1.3zM15 12l-9.6 9.3 10.6-6.1zM5.4 2.7 15 12l1-3.2z" /></svg>
        <span><small>Get it on</small><b>Google Play</b></span>
      </ExternalLink>
    </div>
  );
}

/** Full-width banner: the 33 Georgian letters drift past, with a row of facts underneath. */
export function AlphabetBanner() {
  const row = ALPHABET.map(([l, s]) => (
    <span className="banner__item" key={l}><b lang="ka">{l}</b><i>{s}</i></span>
  ));
  return (
    <section className="banner" aria-label="The Georgian alphabet">
      <div className="banner__track" aria-hidden="true">
        <div className="banner__run">{row}</div>
        <div className="banner__run">{row}</div>
      </div>
      <ul className="container banner__facts">
        <li><strong>33</strong> letters in the Georgian alphabet</li>
        <li><strong>A1–C2</strong> structured levels</li>
        <li><strong>iOS, Android, web</strong> learn anywhere</li>
        <li><strong>Batumi</strong> our home since 2024</li>
      </ul>
    </section>
  );
}

/** Adds .is-in to [data-reveal] elements once they scroll into view. */
export function useReveal(key) {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.15 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}

/** Hero phone: step through the 33 Georgian letters. */
export function AlphabetPhone() {
  const [i, setI] = useState(0);
  const [letter, sound] = ALPHABET[i];
  return (
    <div className="phone-wrap">
      <div>
        <div className="phone">
          <div className="phone__screen">
            <div className="phone__bar">
              <span style={{ display: "inline-flex", alignItems: "center", gap: ".45rem" }}>
                <img src="/img/logo.jpg" alt="" /> Georgify
              </span>
              <span>Alphabet</span>
            </div>
            <div className="phone__progress" aria-hidden="true"><i style={{ width: `${((i + 1) / ALPHABET.length) * 100}%` }} /></div>
            <p className="phone__count">Letter {i + 1} of {ALPHABET.length}</p>
            <div className="phone__card" aria-live="polite">
              <div>
                <div className="phone__letter" key={i} lang="ka">{letter}</div>
                <p className="phone__sound">sounds like <b>{sound}</b></p>
              </div>
            </div>
            <button type="button" className="btn btn--primary phone__next" onClick={() => setI((n) => (n + 1) % ALPHABET.length)}>
              Next letter {Icon.arrow}
            </button>
          </div>
        </div>
        <p className="phone__caption">Try it: tap through the alphabet. (Illustration of a Georgify lesson.)</p>
      </div>
    </div>
  );
}

/** Second phone: a vocabulary lesson screen built from the real word list. */
export function VocabPhone() {
  const lesson = WORDS.slice(0, 5);
  return (
    <div className="phone-wrap">
      <div>
        <div className="phone" style={{ animation: "none" }}>
          <div className="phone__screen">
            <div className="phone__bar">
              <span style={{ display: "inline-flex", alignItems: "center", gap: ".45rem" }}>
                <img src="/img/logo.jpg" alt="" /> Georgify
              </span>
              <span>A1 · Lesson 1</span>
            </div>
            <p className="vocab__title">First words</p>
            <ul className="vocab">
              {lesson.map(([ka, tr, en]) => (
                <li key={ka}>
                  <span className="ka" lang="ka">{ka}</span>
                  <span><b>{tr}</b>{en}</span>
                </li>
              ))}
            </ul>
            <span className="btn btn--primary phone__next" aria-hidden="true">Start lesson</span>
          </div>
        </div>
        <p className="phone__caption">Illustration of a Georgify vocabulary lesson.</p>
      </div>
    </div>
  );
}

/** Same word for everyone on a given day; the button steps through the list. */
export function WordOfTheDay({ id }) {
  const [i, setI] = useState(() => Math.floor(Date.now() / 864e5) % WORDS.length);
  const [ka, tr, en] = WORDS[i];
  return (
    <section className="section section--forest" id={id}>
      <div className="container wotd">
        <div>
          <h2 className="wotd__word" lang="ka"><span key={i}>{ka}</span></h2>
          <p className="wotd__meta"><b>{tr}</b> · means “{en}”</p>
          <p className="wotd__meta">Your Georgian word of the day</p>
        </div>
        <button className="btn btn--gold" type="button" onClick={() => setI((n) => (n + 1) % WORDS.length)}>
          Another word {Icon.refresh}
        </button>
      </div>
    </section>
  );
}

/**
 * A form with no backend: on submit it opens the visitor's email app
 * with the fields filled in, then shows a thank-you note.
 */
export function useMailtoForm(subject) {
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const body = [...new FormData(form).entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    form.reset();
  };
  return { sent, onSubmit };
}

const s = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
export const Icon = {
  arrow: <svg {...s}><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
  external: <svg {...s}><path d="M7 17 17 7M8 7h9v9" /></svg>,
  chev: <svg {...s} strokeWidth={2.5}><path d="M6 9l6 6 6-6" /></svg>,
  up: <svg {...s} strokeWidth={2.5}><path d="M18 15l-6-6-6 6" /></svg>,
  check: <svg {...s} strokeWidth={2.5}><path d="M20 6 9 17l-5-5" /></svg>,
  refresh: <svg {...s}><path d="M21 12a9 9 0 1 1-2.6-6.4M21 4v5h-5" /></svg>,
  phoneApp: <svg {...s}><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></svg>,
  award: <svg {...s}><circle cx="12" cy="8" r="6" /><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5" /></svg>,
  search: <svg {...s}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
  book: <svg {...s}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z" /></svg>,
  people: <svg {...s}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></svg>,
  globe: <svg {...s}><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></svg>,
  briefcase: <svg {...s}><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></svg>,
  pin: <svg {...s}><path d="M12 22s8-7.5 8-13a8 8 0 1 0-16 0c0 5.5 8 13 8 13z" /><circle cx="12" cy="9" r="3" /></svg>,
  mail: <svg {...s}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></svg>,
  phone: <svg {...s}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>,
  clock: <svg {...s}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>,
  calendar: <svg {...s}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>,
  Facebook: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z" /></svg>,
  Instagram: <svg {...s}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>,
  LinkedIn: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM2 9h4v12H2zM9 9h4v1.7c.6-1 1.9-2 4-2 4 0 5 2.5 5 6V21h-4v-5.5c0-1.5-.3-3-2.2-3S13 14 13 15.5V21H9z" /></svg>,
  TikTok: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 3c.3 2.2 1.7 3.8 4 4v3.3c-1.5 0-2.9-.4-4-1.1V15a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.4a2.7 2.7 0 1 0 1.8 2.5V3z" /></svg>,
};

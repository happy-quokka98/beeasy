import { Link } from "react-router-dom";
import { LINKS, PLANS } from "../data.js";
import { AlphabetPhone, ExternalLink, Icon, SectionHead, StoreButtons, WordOfTheDay, usePageMeta } from "../components/ui.jsx";

const FEATURES = [
  { icon: Icon.book, title: "The alphabet, step by step", text: "All 33 letters of Mkhedruli, the modern Georgian script." },
  { icon: Icon.phoneApp, title: "A1 to C2 lessons", text: "Grammar, vocabulary, listening and speaking in a clear structure." },
  { icon: Icon.globe, title: "Words for real life", text: "Topic vocabulary for tourists, students and professionals." },
  { icon: Icon.people, title: "Culture and history", text: "Texts on Georgian culture, dialects and the older scripts." },
];

function PlanCard({ plan }) {
  return (
    <div className={`card price ${plan.featured ? "featured" : ""}`}>
      {plan.featured && <span className="tag tag--gold badge-pop">Popular</span>}
      <p className="price__name">{plan.name}</p>
      <div className="price__amount">{plan.price}{plan.per && <small>{plan.per}</small>}</div>
      <p>{plan.blurb}</p>
      <ul>{plan.features.map((f) => <li key={f}>{Icon.check}<span>{f}</span></li>)}</ul>
      <Link className={`btn ${plan.featured ? "btn--primary" : "btn--outline"}`} to={`/contact?plan=${plan.id}`}>Join the waitlist</Link>
    </div>
  );
}

export default function Georgify() {
  usePageMeta("Georgify | Learn Georgian A1–C2 | BEEASY", "Georgify (გაქართულება) is a structured app for learning Georgian from A1 to C2. Available on the App Store, Google Play and the web.");

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="crumbs"><Link to="/">Home</Link> / Georgify</p>
            <h1>Learn Georgian with <em>Georgify</em></h1>
            <p className="lead">
              <span className="ka" lang="ka">გაქართულება</span>: structured Georgian from A1 to C2, covering the alphabet, grammar,
              vocabulary, listening and speaking, plus the culture behind the words.
            </p>
            <StoreButtons />
            <div className="hero__secondary">
              <ExternalLink href={LINKS.webApp}>Use Georgify in your browser</ExternalLink>
            </div>
          </div>
          <AlphabetPhone />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="What you will learn" lead="Everything you need to read, write and speak Georgian with confidence." />
          <div className="grid grid--4" data-reveal>
            {FEATURES.map((f) => (
              <div key={f.title} className="card">
                <div className="card__icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WordOfTheDay id="word" />

      <section className="section section--mint" id="plans">
        <div className="container">
          <SectionHead center title="Choose your plan" lead="Start free today. Paid plans are coming soon, so join the waitlist to be first in line." />
          <div className="grid grid--3" data-reveal style={{ alignItems: "stretch" }}>
            {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}

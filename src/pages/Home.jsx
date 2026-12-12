import { Link } from "react-router-dom";
import { LINKS, PARTNERS } from "../data.js";
import { AlphabetBanner, AlphabetPhone, ExternalLink, Icon, SectionHead, StoreButtons, VocabPhone, WordOfTheDay, useMailtoForm, usePageMeta } from "../components/ui.jsx";

const FOUNDERS = [
  { img: "/img/nino.jpg", name: "Nino Kakabadze", role: "Co-founder", text: "Promotes languages and culture, including Japanese language and culture exhibitions." },
  { img: "/img/ana.jpg", name: "Ana Sarishvili", role: "Co-founder · Head accountant & auditor", text: "Helped build the Georgian teaching program; former foreign-language tutor." },
];

function Newsletter() {
  const { sent, onSubmit } = useMailtoForm("Newsletter sign-up");
  return (
    <form className={`form ${sent ? "sent" : ""}`} onSubmit={onSubmit}>
      <div className="newsletter">
        <input type="email" name="email" placeholder="Your email address" required aria-label="Email address" />
        <button className="btn btn--gold" type="submit">Subscribe</button>
      </div>
      <p className="form-success">Thank you! Your email app should open with your sign-up ready to send.</p>
    </form>
  );
}

export default function Home() {
  usePageMeta(
    "BEEASY | Learn Georgian the easy way · Batumi",
    "BEEASY is a center of education and culture in Batumi, Georgia. Learn Georgian from A1 to C2 with the Georgify app, or sit the PJC Bridge Japanese exam."
  );

  return (
    <>
      <section className="hero hero--home">
        <div className="container hero__grid">
          <div>
            <h1><span className="hero__line">Georgian,</span> <span className="hero__line">made <em>easy.</em></span></h1>
            <p className="lead">
              Learn the Georgian alphabet, everyday phrases and grammar, from A1 to C2, with Georgify:
              the language app from BEEASY, a center of education and culture in Batumi.
            </p>
            <StoreButtons />
            <div className="btn-row" style={{ marginTop: ".9rem" }}>
              <Link className="btn btn--outline" to="/#pjc">Sit the PJC Japanese exam {Icon.arrow}</Link>
            </div>
            <div className="hero__secondary">
              <ExternalLink href={LINKS.webApp}>Use Georgify in your browser</ExternalLink>
            </div>
          </div>
          <AlphabetPhone />
        </div>
      </section>

      <AlphabetBanner />

      <section className="section">
        <div className="container">
          <SectionHead title="Two ways to learn with BEEASY" lead="Start Georgian in your pocket, or prove your Japanese with an international exam here in Batumi." />
          <div className="doors" data-reveal>
            <article className="door door--learn">
              <h3>Learn Georgian with Georgify</h3>
              <p>A structured course from the first letter to fluent conversation, with culture and history along the way. Out now on iOS, Android and the web.</p>
              <div className="btn-row">
                <Link className="btn btn--gold" to="/georgify">Explore Georgify {Icon.arrow}</Link>
                <ExternalLink className="btn btn--ghost-light" href={LINKS.webApp}>Open web app</ExternalLink>
              </div>
            </article>
            <article className="door door--exam" id="pjc">
              <h3>Sit the PJC Bridge Japanese exam</h3>
              <p>BEEASY is an official venue for the Practical Japanese Communication test (実践日本語コミュニケーション検定), run with Certify Co. LTD.</p>
              <span className="tag tag--gold">{Icon.award} Certified venue</span>
              <div className="btn-row">
                <ExternalLink className="btn btn--primary" href={LINKS.pjcInterest}>Show interest {Icon.arrow}</ExternalLink>
                <ExternalLink className="btn btn--outline" href={LINKS.exam}>Exam platform</ExternalLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--mint">
        <div className="container split">
          <div>
            <h2>Everything from ა to fluent</h2>
            <p className="lead" style={{ marginTop: "1rem" }}>Georgian has its own alphabet and more than 3,000 years of history. Georgify breaks it into small steps you can take every day.</p>
            <ul className="checklist" data-reveal>
              <li>All 33 letters of the Georgian alphabet, one at a time</li>
              <li>Structured A1 to C2 lessons: grammar, vocabulary, listening and speaking</li>
              <li>Vocabulary for travel, study and work</li>
              <li>Texts on Georgian culture and history</li>
            </ul>
            <div className="btn-row mt-2"><Link className="btn btn--primary" to="/georgify">See plans and features</Link></div>
          </div>
          <VocabPhone />
        </div>
      </section>

      <WordOfTheDay />

      <section className="section">
        <div className="container">
          <div className="split" style={{ alignItems: "start" }}>
            <div>
              <h2>Built in Batumi, by educators</h2>
              <p className="lead" style={{ marginTop: "1rem" }}>
                BEEASY was founded on 22 February 2024 to make learning accessible, effective and authentic, starting with
                Georgian, a language often called impossible.
              </p>
              <div className="btn-row mt-2"><Link className="btn btn--outline" to="/about">About BEEASY {Icon.arrow}</Link></div>
            </div>
            <div className="founders" data-reveal>
              {FOUNDERS.map((f) => (
                <article key={f.name} className="founder">
                  <img src={f.img} alt={f.name} loading="lazy" />
                  <div>
                    <h3>{f.name}</h3>
                    <p className="role">{f.role}</p>
                    <p>{f.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--mint" id="certifications">
        <div className="container">
          <SectionHead title="International certifications" lead="BEEASY is recognised to run international exams in Batumi." />
          <div className="grid cert-grid" data-reveal>
            <a className="card cert" href={LINKS.pjcCertificate} target="_blank" rel="noopener noreferrer">
              <img src="/img/pjc-cert.jpg" alt="PJC Bridge examination venue certificate for BEEASY LLC" loading="lazy" />
              <div className="stack">
                <h3>PJC Bridge examination venue</h3>
                <p>Issued by Certify Co. LTD for the Practical Japanese Communication test.</p>
                <span className="text-link">View the certificate {Icon.external}</span>
              </div>
            </a>
            <div className="soon"><h3>More certifications</h3><p>New international exams are on the way.</p><span className="tag tag--soon">Coming soon</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center title="Trusted by our partners" />
          <div className="logo-row" data-reveal>
            {PARTNERS.map((p) => <ExternalLink key={p.name} href={p.main}>{p.name}</ExternalLink>)}
          </div>
          <p className="center mt-2"><Link className="text-link" to="/partners">Meet our partners {Icon.arrow}</Link></p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Get BEEASY news</h2>
              <p>Updates on Georgify, events, exams and Bee'Scholar. No spam, and we respect your privacy.</p>
            </div>
            <Newsletter />
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from "react-router-dom";
import { PageHero, SectionHead, StoreButtons, usePageMeta } from "../components/ui.jsx";

const VALUES = [
  ["Excellence", "High standards in every lesson, exam and event."],
  ["Diversity", "Many languages, cultures and learners, all welcome."],
  ["Innovation", "Smart technology that makes learning simpler."],
  ["Integrity", "Honest, transparent and authentic education."],
  ["Community", "Learning together through events, clubs and partners."],
  ["Continuous improvement", "We keep listening, testing and getting better."],
];

const FOUNDERS = [
  { img: "/img/nino.jpg", name: "Nino Kakabadze", role: "Co-founder", text: "Promotes languages and culture, and takes part in events such as Japanese language and culture exhibitions." },
  { img: "/img/ana.jpg", name: "Ana Sarishvili", role: "Co-founder · Head accountant & auditor", text: "Helped build the Georgian teaching program and has worked as a foreign-language tutor." },
];

export default function About() {
  usePageMeta("About | BEEASY", "BEEASY LLC was founded in Batumi on 22 February 2024 as a center of education and culture. Meet the founders and read our mission.");

  return (
    <>
      <PageHero
        crumb="About"
        title="A center of education and culture in Batumi"
        lead="Founded on 22 February 2024. Our mission: accessible, effective and authentic learning in native and foreign languages, cultures and professional fields."
      />

      <section className="section">
        <div className="container split">
          <div>
            <h2>Learning, made easy</h2>
            <div className="stack" style={{ marginTop: "1.25rem" }}>
              <p className="lead">BEEASY started from one belief: learning should not feel hard.</p>
              <p>We use activities, events and smart technology, with a simpler method, to help people learn languages, discover cultures and build professional skills.</p>
              <p>Our first project, <strong>Georgify</strong>, teaches Georgian, a language with its own unique alphabet and more than 3,000 years of history behind it.</p>
            </div>
            <div className="btn-row mt-2"><Link className="btn btn--primary" to="/services">See what we offer</Link></div>
          </div>
          <div className="media" style={{ maxWidth: 420, justifySelf: "center", background: "var(--forest)" }}><img src="/img/logo.jpg" alt="BEEASY bee logo" style={{ aspectRatio: "1" }} /></div>
        </div>
      </section>

      <section className="section section--mint">
        <div className="container">
          <SectionHead title="What we stand for" />
          <div className="values">
            {VALUES.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center title="Meet the founders" />
          <div className="grid grid--2" data-reveal style={{ maxWidth: 880, marginInline: "auto" }}>
            {FOUNDERS.map((f) => (
              <article key={f.name} className="card card--media person">
                <div className="card__img"><img src={f.img} alt={f.name} loading="lazy" /></div>
                <div className="card__body">
                  <h3>{f.name}</h3>
                  <p className="role">{f.role}</p>
                  <p>{f.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Georgian is not as hard as you think</h2>
              <p>Georgify is a fun, effective app for learning Georgian. It aims to raise awareness of the language and prove that anyone can learn it.</p>
            </div>
            <StoreButtons light />
          </div>
        </div>
      </section>
    </>
  );
}

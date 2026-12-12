import { Link } from "react-router-dom";
import { Icon, PageHero, SectionHead, usePageMeta } from "../components/ui.jsx";

const SERVICES = [
  { icon: Icon.book, title: "A1–C2 language learning", text: "Full resources at every level, from reading the alphabet to speaking with confidence.", to: "/georgify" },
  { icon: Icon.globe, title: "Cultural & history insights", text: "The stories, traditions and more than 3,000 years of history behind Georgia." },
  { icon: Icon.briefcase, title: "Professional training", text: "Courses in finance, business and other languages, for learners who want to grow their careers." },
  { icon: Icon.award, title: "International examinations", text: "An official venue for the PJC Bridge Practical Japanese Communication test.", to: "/#pjc" },
];

const STEPS = [
  { icon: Icon.search, title: "Explore", text: "Choose a language, culture or skill that interests you." },
  { icon: Icon.book, title: "Learn", text: "Follow short, structured lessons at your own pace." },
  { icon: Icon.people, title: "Practise", text: "Join events, clubs and workshops with our community." },
  { icon: Icon.award, title: "Certify", text: "Prove your level with recognised international exams." },
];

export default function Services() {
  usePageMeta("Services | BEEASY", "Education and training from BEEASY: A1–C2 Georgian with Georgify, Georgian culture and history, professional training, and international exams.");

  return (
    <>
      <PageHero
        crumb="Services"
        title="Education and training services"
        lead="Georgify is our main service. Around it we offer cultural programs, professional training and international examinations."
      >
        <div className="btn-row"><Link className="btn btn--primary" to="/contact">Ask about a course</Link></div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="grid grid--2" data-reveal>
            {SERVICES.map((s) => {
              const body = (
                <>
                  <div className="card__icon">{s.icon}</div>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    {s.to && <p style={{ marginTop: "1rem" }}><span className="text-link">Learn more {Icon.arrow}</span></p>}
                  </div>
                </>
              );
              return s.to
                ? <Link key={s.title} to={s.to} className="card">{body}</Link>
                : <article key={s.title} className="card">{body}</article>;
            })}
          </div>
        </div>
      </section>

      <section className="section section--forest">
        <div className="container">
          <SectionHead center title="How it works" />
          <div className="grid grid--4" data-reveal>
            {STEPS.map((s) => (
              <div key={s.title} className="card">
                <div className="card__icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container center">
          <h2>Ready to start?</h2>
          <p className="lead" style={{ margin: "1rem auto 0" }}>Tell us what you want to learn and we will help you find the right path.</p>
          <div className="btn-row mt-2" style={{ justifyContent: "center" }}>
            <Link className="btn btn--primary" to="/contact">Contact us</Link>
            <Link className="btn btn--outline" to="/georgify">Explore Georgify</Link>
          </div>
        </div>
      </section>
    </>
  );
}

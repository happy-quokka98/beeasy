import { Link } from "react-router-dom";
import { Icon, PageHero, SectionHead, usePageMeta } from "../components/ui.jsx";

const EVENTS = ["Conference", "Workshop series", "Lecture night"];

export default function BeeScholar() {
  usePageMeta("Bee'Scholar | BEEASY", "Bee'Scholar is BEEASY's non-profit for educational and cognitive activities: workshops, clubs, lectures, seminars and conferences.");

  return (
    <>
      <PageHero
        crumb="Bee'Scholar"
        title="Bee'Scholar"
        lead="A non-profit that supports learning beyond the classroom: workshops, clubs, lectures and conferences for curious minds. Launching soon."
        image="/img/beescholar.jpg"
        imageAlt="Bee'Scholar"
      >
        <div className="btn-row"><Link className="btn btn--primary" to="/contact">Get involved</Link></div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHead title="What Bee'Scholar does" />
          <ul className="checklist" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", marginTop: 0 }}>
            <li>Supports educational and cognitive activities</li>
            <li>Runs workshops and clubs</li>
            <li>Hosts lectures, seminars and conferences</li>
            <li>Seeks grants to widen access to education</li>
          </ul>
        </div>
      </section>

      <section className="section section--mint" id="conferences">
        <div className="container">
          <SectionHead title="Upcoming events" lead="Our first conferences and seminars are being planned. Subscribe on the home page or contact us to hear first." />
          <div className="grid grid--3" data-reveal>
            {EVENTS.map((e) => (
              <div key={e} className="soon">
                <h3>{e}</h3>
                <span className="tag tag--soon">{Icon.calendar} Dates to be announced</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

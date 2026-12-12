import { Link } from "react-router-dom";
import { PARTNERS } from "../data.js";
import { ExternalLink, PageHero, usePageMeta } from "../components/ui.jsx";

export default function Partners() {
  usePageMeta("Partners | BEEASY", "BEEASY works with the Georgian Police Fund, Batumi Medical Academy, White Perla, Equilibrium and Certify Co. LTD (PJC Bridge).");

  return (
    <>
      <PageHero
        crumb="Partners"
        title="Our partners"
        lead="These organizations share our belief in accessible education and cultural exchange."
      />

      <section className="section">
        <div className="container">
          <div className="grid grid--3" data-reveal>
            {PARTNERS.map((p) => (
              <article key={p.name} className="card partner">
                <div className="partner__mono" aria-hidden="true">{p.mono}</div>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <div className="partner__links">
                  {p.links.map(([label, href]) => <ExternalLink key={label} className="chip" href={href}>{label}</ExternalLink>)}
                </div>
              </article>
            ))}
            <div className="soon">
              <h3>Become a partner</h3>
              <p>Want to work with BEEASY on education, culture or exams?</p>
              <div className="btn-row" style={{ marginTop: ".5rem" }}><Link className="btn btn--primary" to="/contact">Get in touch</Link></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

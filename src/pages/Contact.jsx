import { useSearchParams } from "react-router-dom";
import { CONTACT } from "../data.js";
import { Icon, PageHero, useMailtoForm, usePageMeta } from "../components/ui.jsx";

export default function Contact() {
  usePageMeta("Contact | BEEASY", "Contact BEEASY LLC in Batumi, Georgia. Email beeasycooperation@be-easy.org or call (+995) 557 977 696. Open Monday to Friday, 09:00–18:00.");
  const { sent, onSubmit } = useMailtoForm("Website enquiry");

  // Arriving from a Georgify "Join the waitlist" button: ?plan=standard
  const [params] = useSearchParams();
  const plan = params.get("plan");
  const planName = plan ? plan[0].toUpperCase() + plan.slice(1) : null;

  return (
    <>
      <PageHero
        crumb="Contact"
        title="Contact us"
        lead="We value every conversation with our community and reply quickly to calls and emails."
      />

      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <h2>Get in touch</h2>
            <div className="info-list">
              <div className="info">
                <div className="card__icon">{Icon.pin}</div>
                <div><h3>Visit us</h3><p>{CONTACT.addressLines[0]}<br />{CONTACT.addressLines[1]}</p></div>
              </div>
              <div className="info">
                <div className="card__icon">{Icon.mail}</div>
                <div><h3>Email</h3><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
              </div>
              <div className="info">
                <div className="card__icon">{Icon.phone}</div>
                <div>
                  <h3>Phone</h3>
                  {CONTACT.phones.map((p, i) => <span key={p.tel}>{i > 0 && <br />}<a href={`tel:${p.tel}`}>{p.label}</a></span>)}
                </div>
              </div>
              <div className="info">
                <div className="card__icon">{Icon.clock}</div>
                <div><h3>Opening hours</h3><p>Monday – Friday: 09:00 – 18:00<br />Saturday – Sunday: closed</p></div>
              </div>
            </div>
          </div>

          <form className={`card form ${sent ? "sent" : ""}`} style={{ padding: "clamp(1.5rem, 4vw, 2.5rem)", boxShadow: "var(--shadow)" }} onSubmit={onSubmit} key={plan || "none"}>
            <h3 style={{ fontSize: "1.5rem" }}>Send us a message</h3>
            <div className="row">
              <div className="field"><label htmlFor="name">Name</label><input id="name" name="Name" required autoComplete="name" /></div>
              <div className="field"><label htmlFor="email">Email</label><input id="email" name="Email" type="email" required autoComplete="email" /></div>
            </div>
            <div className="field">
              <label htmlFor="topic">Topic</label>
              <select id="topic" name="Topic" defaultValue={plan ? "Georgify waitlist" : "General question"}>
                <option>General question</option>
                <option value="Georgify waitlist">Georgify plan waitlist</option>
                <option>PJC Bridge exam</option>
                <option>Bee'Scholar</option>
                <option>Partnership</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="msg">Message</label>
              <textarea id="msg" name="Message" required defaultValue={planName ? `I'd like to join the waitlist for the Georgify ${planName} plan.` : ""} />
            </div>
            <button className="btn btn--primary" type="submit">Send message {Icon.arrow}</button>
            <p className="form-note">This opens your email app with your message ready to send.</p>
            <p className="form-success">Thank you! Your email app should now open. Please press send there.</p>
          </form>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <iframe
            className="map"
            title="Map showing BEEASY in Batumi"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&output=embed`}
          />
        </div>
      </section>
    </>
  );
}

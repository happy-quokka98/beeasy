import { Link } from "react-router-dom";
import { PageHero, usePageMeta } from "../components/ui.jsx";

export default function NotFound() {
  usePageMeta("Page not found | BEEASY", "This page does not exist.");
  return (
    <PageHero crumb="Page not found" title="We couldn't find that page" lead="It may have moved, or the link may be mistyped.">
      <div className="btn-row">
        <Link className="btn btn--primary" to="/">Back to home</Link>
        <Link className="btn btn--outline" to="/contact">Contact us</Link>
      </div>
    </PageHero>
  );
}

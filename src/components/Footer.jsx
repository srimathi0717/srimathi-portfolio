import { profile, ui } from "../data";
import { ArrowUp } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>{profile.footer}</p>
        <a className="footer-top" href="#top">
          {ui.backToTop}
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}

import { Link } from "@tanstack/react-router";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Apalle+Gårdsväg+1,+746+93+Bålsta";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link to="/" className="footer-brand">
          <img alt="" src="/bardhelogo.png" className="footer-logo" />
          <span className="silver-text">Riddarna af Bardhe</span>
        </Link>

        <div className="footer-columns">
          <nav aria-label="Sidfot" className="footer-col">
            <h2>Utforska</h2>
            <ul>
              <li>
                <Link to="/om-oss">Om oss</Link>
              </li>
              <li>
                <Link to="/evenemang">Evenemang</Link>
              </li>
              <li>
                <Link to="/föreningen">Föreningen</Link>
              </li>
              <li>
                <Link to="/kalender">Kalender</Link>
              </li>
            </ul>
          </nav>

          <div className="footer-col">
            <h2>Hitta hit</h2>
            <address>
              Apalle Gårdsväg 1
              <br />
              746 93 Bålsta
            </address>
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
              Visa på karta
            </a>
          </div>

          <div className="footer-col">
            <h2>Följ oss</h2>
            <ul>
              <li>
                <a
                  href="https://www.facebook.com/bardhe.se"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/riddarna_af_bardhe/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <Link to="/kontakt">Kontakt</Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="footer-bottom">
          © {new Date().getFullYear()} Riddarna af Bardhe ·{" "}
          <Link to="/bildkallor">Bildkällor</Link>
        </p>
      </div>
    </footer>
  );
}

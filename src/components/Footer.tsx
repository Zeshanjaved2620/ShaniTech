import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer id="about">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo">
              <span className="mark">
                <svg viewBox="0 0 30 30" fill="none">
                  <circle
                    cx="15"
                    cy="15"
                    r="13.5"
                    stroke="#59E8C4"
                    strokeWidth="1.4"
                    opacity="0.5"
                  />
                  <path
                    d="M6 15 L11 15 L13 9 L17 21 L19 15 L24 15"
                    stroke="#59E8C4"
                    strokeWidth="1.6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              ZESHAN <span className="slash">//</span>
              <span className="sub">TECH</span>
            </div>

            <p>
              Independent technology writing — AI, software,
              security and the gadgets worth caring about.
              Built and edited by Zeshan.
            </p>

            <div className="social-row">
              <a href="#" aria-label="X / Twitter">
                𝕏
              </a>

              <a href="#" aria-label="GitHub">
                GH
              </a>

              <a href="#" aria-label="LinkedIn">
                in
              </a>

              <a href="#" aria-label="RSS">
                RSS
              </a>
            </div>
          </div>

          <div className="fcol">
            <h5>Explore</h5>

            <a href="#featured">Home</a>
            <a href="#articles">Articles</a>
            <a href="#categories">Categories</a>
            <a href="#newsletter">Newsletter</a>
          </div>

          <div className="fcol">
            <h5>Categories</h5>

            <a href="#">Artificial Intelligence</a>
            <a href="#">Cybersecurity</a>
            <a href="#">Web Development</a>
            <a href="#">Gadgets</a>
          </div>

          <div className="fcol">
            <h5>Company</h5>
            <Link to="/author">About Zeshan</Link>
            <a href="#">About Zeshan</a>
            <a href="#">Write for us</a>
            <a href="#">Contact</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Zeshan Tech. All rights reserved.</span>

          <span className="mono">
            Designed &amp; built with a pulse ◆
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
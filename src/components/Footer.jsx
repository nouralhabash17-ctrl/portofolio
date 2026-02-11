import "./Footer.css";
import { FiFacebook, FiTwitter, FiLinkedin, FiInstagram } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-copy">
          © 2024 All Rights Reserved
        </p>

        <p className="footer-dev">
          Development by Lorina
        </p>

        <div className="footer-socials">
          <a
            href="https://www.facebook.com/share/1BqVd9Xnof/"
            target="_blank"
            rel="noreferrer"
          >
            <FiFacebook />
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noreferrer"
          >
            <FiTwitter />
          </a>

            <a
            href="https://www.linkedin.com/in/nourha-gharbi-702542258/"
            target="_blank"
            rel="noreferrer"
          >
            <FiLinkedin />
          </a>
           <a
            href="https://www.instagram.com/nourha2005?igsh=MXRpM2QyZTY0MXptZw=="
            target="_blank"
            rel="noreferrer"
          >
            <FiInstagram />
          </a>
        </div>
      </div>
    </footer>
  );
}
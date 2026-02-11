import "./ContactSection.css";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <span className="contact-label">Contact</span>

      <h2 className="contact-title">
        Let’s Discuss Your <span>Project</span>
      </h2>

      <div className="contact-wrapper">
        {/* LEFT INFO */}
        <div className="contact-info">
          <div className="info-item">
            <div className="icon-box">
              <FiPhone />
            </div>
            <div>
              <p className="info-title">Call me</p>
              <p className="info-text">+963964908718</p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon-box">
              <FiMail />
            </div>
            <div>
              <p className="info-title">Email me</p>
              <p className="info-text">noor.haba.2005@gmail.com</p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon-box">
              <FiMapPin />
            </div>
            <div>
              <p className="info-title">Address</p>
              <p className="info-text">Damascus, Syria</p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form className="contact-form">
          <div className="form-row">
            <input type="text" placeholder="Full name" />
            <input type="email" placeholder="Your email" />
          </div>

          <input type="text" placeholder="Phone number" />

          <textarea placeholder="Message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
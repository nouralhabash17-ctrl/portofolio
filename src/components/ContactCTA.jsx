import "./ContactCTA.css";
import { useNavigate } from "react-router-dom";

export default function ContactCTA() {
  const navigate = useNavigate();

  return (
    <section className="contact-cta">
      <div className="cta-card">

        <div className="cta-text">
          <h2>Try me out, risk free!</h2>
          <p>
            If you’re not happy with the design after the first draft,  
            I’ll refund your deposit, no questions asked.
          </p>
        </div>

        <button className="cta-btn" onClick={() => navigate("/contact")}>
          <span>Contact</span>
          <span className="arrow">→</span>
        </button>

      </div>
    </section>
  );
}
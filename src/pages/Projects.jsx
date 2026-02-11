import { useState } from "react";
import "./Projects.css";
import projectImg from "../assets/img/projects/project1.png";
import demoIcon from "../assets/img/projects/Icon.png"; // ← أيقونة PNG
import { FiX } from "react-icons/fi";
import SliderSection from "../components/SliderSection";
import Footer from "../components/Footer";

export default function Projects() {
  const [open, setOpen] = useState(false);

  return (
    <section className="project-details-page">
      <div className="project-details-container">

        {/* IMAGE — LEFT */}
        <div
          className="project-details-image"
          onClick={() => setOpen(true)}
        >
          <img src={projectImg} alt="Educational Platform" />
        </div>

        {/* CONTENT — RIGHT */}
        <div className="project-details-content">

          <div className="project-title-row">
            <h2>Educational Platform</h2>

            <a
              href="https://your-demo-link.com"
              target="_blank"
              rel="noreferrer"
              className="project-details-arrow"
            >
              <img src={demoIcon} alt="Demo icon" />
            </a>
          </div>

          <span className="project-date">12-5-2024</span>

          <p className="project-description">
            Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa
            nibh lectus netus in. Aliquet donec morbi convallis pretium.
            Turpis tempus pharetra.
          </p>

          <ul className="project-tech">
            <li><strong>Basic Languages:</strong> Html5, Css, Javascript</li>
            <li><strong>Framework:</strong> Bootstrap</li>
            <li><strong>Libraries:</strong> React.js</li>
          </ul>

          <a
            href="https://github.com/your-repo"
            target="_blank"
            rel="noreferrer"
            className="project-btn"
          >
            Github Repo
          </a>

        </div>
      </div>

      {/* FULLSCREEN IMAGE */}
      {open && (
        <div className="project-fullscreen">
          <button
            className="project-fullscreen-close"
            onClick={() => setOpen(false)}
          >
            <FiX />
          </button>

          {/* DEMO ICON — ONLY IN FULLSCREEN */}
          <a
            href="https://your-demo-link.com"
            target="_blank"
            rel="noreferrer"
            className="project-fullscreen-demo"
          >
            <img src={demoIcon} alt="Demo icon fullscreen" />
          </a>

          <img src={projectImg} alt="Educational Platform Fullscreen" />
        </div>
      )}

      <SliderSection />
      <Footer />
    </section>
  );
}
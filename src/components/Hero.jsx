import "./Hero.css";
import profile from "../assets/img/Homeimages.png";
import lines1 from "../assets/img/vector1.png";
import lines2 from "../assets/img/vector2.png";
import cv from "../assets/cv Nour Alhabash.pdf";

function Hero() {
  return (
    <section className="hero">
      <img src={lines1} alt="vector 1" className="hero-lines lines-1" />
      <img src={lines2} alt="vector 2" className="hero-lines lines-2" />

      <div className="hero-content">
        <div className="hero-text">
          <h1>
            HEY!<span> I’m Laura,
            <br />
            Frontend Developer</span>
          </h1>

          <p>
            Agency-quality Webflow websites with
            <br />
            the personal touch of a freelancer.
          </p>

          <a href={cv} download className="cv-btn">
            Download CV
          </a>
        </div>
        <div className="hero-image">
          <img src={profile} alt="Laura" />
        </div>
      </div>
      <div className="hero-line1">
        <svg viewBox="0 0 1000 20" preserveAspectRatio="none">
          <line
            x1="0"
            y1="10"
            x2="1000"
            y2="10"
            className="dashed-line"
          />
          <circle cx="500" cy="10" r="6" className="line-dot" />
        </svg>
      </div>
    </section>
  );
}

export default Hero;
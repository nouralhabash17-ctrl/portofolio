import "./Educationsection.css";

// صور الخطوط (خطين)
import lineLeft from "../assets/img/Frame1.png";
import lineRight from "../assets/img/Frame2.png";


// صور المربعات
import squareLeft from "../assets/img/1.png";
import squareRight from "../assets/img/2.png";

// سهم لفوق
import arrowUp from "../assets/img/gh.png";

export default function EducationSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="education" className="education-section">

      {/* مربعات الزوايا */}
      <img src={squareLeft} className="square left-square" alt="" />
      <img src={squareRight} className="square right-square" alt="" />

      {/* العنوان */}
      <div className="education-header">
        <span>Education and Experience</span>
        <h2>Education & Experience</h2>
      </div>

      {/* المحتوى */}
      <div className="education-content">

        {/* العمود اليسار */}
        <div className="education-column">

          <img src={lineLeft} className="timeline-line" alt="" />

          <div className="education-item">
            <h3>Experince Designer</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Duis lacus nunc, posuere in justo vulputate, bibendum sodales
            </p>
          </div>

          <div className="education-item">
            <h3>Frontend Developer</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Duis lacus nunc, posuere in justo vulputate, bibendum sodales
            </p>
          </div>

        </div>

        {/* العمود اليمين */}
        <div className="education-column">

          <img src={lineRight} className="timeline-line" alt="" />

          <div className="education-item">
            <h3>Experince Designer</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Duis lacus nunc, posuere in justo vulputate, bibendum sodales
            </p>
          </div>

          <div className="education-item">
            <h3>Frontend Developer</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Duis lacus nunc, posuere in justo vulputate, bibendum sodales
            </p>
          </div>

        </div>

      </div>

      {/* سهم الرجوع للأعلى */}
      <button className="scroll-top" onClick={scrollToTop}>
        <img src={arrowUp} alt="scroll to top" />
      </button>

    </section>
  );
}
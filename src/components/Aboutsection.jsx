import "./Aboutsection.css";

import htmlIcon from "../assets/img/html.png";
import cssIcon from "../assets/img/css.png";
import jsIcon from "../assets/img/js.png";
import reactIcon from "../assets/img/react.svg";
import gitIcon from "../assets/img/github.png";
import circle1 from "../assets/img/circle1.png";
import circle2 from "../assets/img/circle2.png";
import circle3 from "../assets/img/circle3.png";

function Aboutsection() {
  return (
    <section  id="aboutme" className="aboutme">
      <div className="aboutme-container">
        <div className="aboutme-left">
          <div className="orbit">
            {/* icons */}
            <img src={htmlIcon} alt="HTML" className="orbit-icon html" />
            <img src={cssIcon} alt="CSS" className="orbit-icon css" />
            <img src={jsIcon} alt="JS" className="orbit-icon js" />
            <img src={reactIcon} alt="React" className="orbit-icon react" />
            <img src={gitIcon} alt="github" className="orbit-icon git" />
            {/* circles PNG */}
            <img src={circle1} alt="orbit1" className="orbit-image img-1" />
            <img src={circle2} alt="orbit2" className="orbit-image img-2" />
            <img src={circle3} alt="orbit3" className="orbit-image img-3" />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="aboutme-right">
          <h2>About Me</h2>
          <p>
            I am a passionate Frontend Developer with experience in building
            responsive and interactive websites.
          </p>
           {/* SKILLS */}
          <div className="skill">
            <span>HTML5</span>
            <div className="bar">
              <div style={{ width: "95%" }}>
                <span className="bubble">95%</span>
                <span className="circle"></span>
              </div>
            </div>
          </div>

          <div className="skill">
            <span>CSS3</span>
            <div className="bar">
              <div style={{ width: "90%" }}>
                <span className="bubble">90%</span>
                <span className="circle"></span>
              </div>
            </div>
          </div>

          <div className="skill">
            <span>JavaScript</span>
            <div className="bar">
              <div style={{ width: "85%" }}>
                <span className="bubble">85%</span>
                <span className="circle"></span>
              </div>
            </div>
          </div>

          <div className="skill">
            <span>React</span>
            <div className="bar">
              <div style={{ width: "80%" }}>
                <span className="bubble">80%</span>
                <span className="circle"></span>
              </div>
            </div>
          </div>

      
        </div>

      </div>
    </section>
  );
}

export default Aboutsection;
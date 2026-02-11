import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import "./SliderSection.css";

import img1 from "../assets/img/projects/project1.png";
import img2 from "../assets/img/projects/project1.png";
import img3 from "../assets/img/projects/project1.png";
import img4 from "../assets/img/projects/project1.png";

const projects = [
  { image: img1, title: "Educational Platform", tech: "Html - Css - JS", link: "/project/1" },
  { image: img2, title: "Outsource Website", tech: "Html - Css - Bootstrap", link: "/project/1" },
  { image: img3, title: "Portfolio Website", tech: "React - Css", link: "/project/1" },
  { image: img4, title: "Landing Page", tech: "Html - Css", link: "/project/1" },
];

export default function SliderSection() {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < projects.length - 3) setIndex(index + 1);
  };

  const handlePrev = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <section className="slider-section">
      <div className="slider-header">
        <div>
          <span className="slider-label">Portfolio</span>
          <h2 className="slider-title">
            The Best <span>Projects</span>
          </h2>
        </div>

        <div className="slider-arrows">
          <button onClick={handlePrev}>
            <FiArrowLeft />
          </button>
          <button onClick={handleNext}>
            <FiArrowRight />
          </button>
        </div>
      </div>

      <div className="slider-cards">
        {projects.slice(index, index + 3).map((project, i) => (
          <ProjectCard key={i} {...project} />
        ))}
      </div>
    </section>
  );
}
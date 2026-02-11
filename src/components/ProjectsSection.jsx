import ProjectCard from "./ProjectCard";
import "./ProjectCard.css";

import p1 from "../assets/img/projects/p1.jpg";
import p2 from "../assets/img/projects/p2.jpg";
import p3 from "../assets/img/projects/p3.jpg";
import p4 from "../assets/img/projects/p4.jpg";
import p5 from "../assets/img/projects/p5.jpg";
import p8 from "../assets/img/projects/p8.jpg";

export default function ProjectsSection() {
  const projects = [
    {
      image: p1,
      title: "Educational Platform",
      tech: "Html - Css - Vanilla Javascript",
      link: "/project/1",
    },
    {
      image: p2,
      title: "Educational Platform",
      tech: "Html - Css - Vanilla Javascript",
      link: "/project/2",
    },
    {
      image: p3,
      title: "Educational Platform",
      tech: "Html - Css - Vanilla Javascript",
      link: "/project/3",
    },
    {
      image: p4,
      title: "Educational Platform",
      tech: "Html - Css - Vanilla Javascript",
      demo: "https://demo-link-here.com", 
    },
    {
      image: p5,
      title: "Educational Platform",
      tech: "Html - Css - Vanilla Javascript",
      link: "/project/5",
    },
    {
      image: p8,
      title: "Educational Platform",
      tech: "Html - Css - Vanilla Javascript",
      link: "/project/6",
    },
  ];

  return (
    <section className="projects-section">
      <div className="projects-header">
        <div>
          <span className="portfolio">Portfolio</span>
          <h2>
            My Creative Works <br />Latest <span>Projects</span>
          </h2>
        </div>

        <a
          href="https://github.com/USERNAME"
          target="_blank"
          rel="noreferrer"
          className="github-btn"
        >
          View GitHub →
        </a>
      </div>

      <div className="projects-grid">
        {projects.map((item, index) => (
          <ProjectCard
            key={index}
            image={item.image}
            title={item.title}
            tech={item.tech}
            link={item.link}
            demo={item.demo}
          />
        ))}
      </div>
    </section>
  );
}
import { Link } from "react-router-dom";
import "./ProjectCard.css";
import cardIcon from "../assets/img/projects/Icon.png";

export default function ProjectCard({ image, title, tech, link, demo }) {
  return (
    <div className="project-card">
      <div className="project-image">
        <img src={image} alt={title} />
      </div>

      <div className="project-content">
        <div className="project-text">
          <h3>{title}</h3>
          <p>{tech}</p>
        </div>

        {link ? (
          <Link to= "/projects" className="project-arrow">
            <img src={cardIcon} alt="project icon" />
          </Link>
        ) : demo ? (
          <a
            href={demo}
            target="_blank"
            rel="noreferrer"
            className="project-arrow"
          >
            <img src={cardIcon} alt="demo icon" />
          </a>
        ) : (
          <span className="project-arrow disabled">
            <img src={cardIcon} alt="disabled icon" />
          </span>
        )}
      </div>
    </div>
  );
}
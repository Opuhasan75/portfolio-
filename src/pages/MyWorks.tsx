import "../components/styles/Responsive.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { config, isExternalLink } from "../config";
import "./MyWorks.css";
import WorkImage from "../components/WorkImage";
import "../components/styles/Work.css";

const ALL = "All";
const categories = [ALL, ...new Set(config.projects.map((project) => project.category))];

const MyWorks = () => {
  const [category, setCategory] = useState(ALL);
  const projects = config.projects.filter((project) => category === ALL || project.category === category);

  return (
    <div className="myworks-page">
      <div className="myworks-header">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </Link>
        <h1>
          All <span>Works</span>
        </h1>
        <p>A collection of all my projects and creations</p>
      </div>

      <div className="myworks-filters" role="group" aria-label="Filter works by category">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            className="myworks-filter"
            aria-pressed={name === category}
            onClick={() => setCategory(name)}
            data-cursor="disable"
          >
            {name}
          </button>
        ))}
      </div>

      <div className="myworks-grid">
        {projects.map((project, index) => {
          const isInternalLink = Boolean(project.link) && !isExternalLink(project.link);
          const cardContent = (
            <>
              <div className="myworks-card-number">{String(index + 1).padStart(2, "0")}</div>
              <div className="myworks-card-image">
                {project.video ? (
                  <WorkImage image={project.image} alt={project.title} video={project.video} aspectRatio={project.aspectRatio} />
                ) : (
                  <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                )}
              </div>
              <div className="myworks-card-info">
                <h3>{project.title}</h3>
                <p className="myworks-card-category">{project.category}</p>
                <p className="myworks-card-description">{project.description}</p>
                <p className="myworks-card-tech">{project.tech.join(", ")}</p>
              </div>
            </>
          );

          if (project.video) {
            return <div className={`myworks-card ${project.aspectRatio && project.aspectRatio < 1 ? "myworks-reel" : "myworks-landscape"}`} key={project.title}>{cardContent}</div>;
          }

          if (isInternalLink) {
            return (
              <Link
                className="myworks-card"
                key={project.title}
                data-cursor="disable"
                to={project.link}
              >
                {cardContent}
              </Link>
            );
          }

          return (
            <a
              className="myworks-card"
              key={project.title}
              data-cursor="disable"
              href={project.link || undefined}
              target={project.link ? "_blank" : undefined}
              rel={project.link ? "noopener noreferrer" : undefined}
            >
              {cardContent}
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default MyWorks;

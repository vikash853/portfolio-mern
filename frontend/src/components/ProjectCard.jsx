function shortHash(id) {
  return String(id).replace(/[^a-z0-9]/gi, "").slice(-6).padStart(6, "0");
}

export default function ProjectCard({ project }) {
  const { title, description, techStack = [], githubUrl, liveUrl, status, _id } = project;

  return (
    <article className="project-card">
      <div className="project-head">
        <span className="project-hash">#{shortHash(_id)}</span>
        <h3 className="project-title">{title}</h3>
        <span className="project-status">{status || "shipped"}</span>
      </div>
      <p className="project-desc">{description}</p>
      <div className="project-tags">
        {techStack.map((tech) => (
          <span className="project-tag" key={tech}>
            {tech}
          </span>
        ))}
      </div>
      <div className="project-links">
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noreferrer">
            source →
          </a>
        )}
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noreferrer">
            live demo →
          </a>
        )}
      </div>
    </article>
  );
}

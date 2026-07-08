import { useEffect, useState } from "react";
import { fetchProjects } from "../api";
import { fallbackProjects } from "../data/fallback";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [state, setState] = useState("loading"); // loading | live | fallback

  useEffect(() => {
    let cancelled = false;

    fetchProjects()
      .then((data) => {
        if (cancelled) return;
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
          setState("live");
        } else {
          setProjects(fallbackProjects);
          setState("fallback");
        }
      })
      .catch(() => {
        if (cancelled) return;
        setProjects(fallbackProjects);
        setState("fallback");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section-head">
          <span className="section-tag">03</span>
          <h2 className="section-title">projects</h2>
        </div>

        {state === "loading" && <p className="state-msg">$ fetching projects…</p>}
        {state === "fallback" && (
          <p className="state-msg">
            $ api unreachable — showing local data. Start the backend to load
            live projects.
          </p>
        )}

        <div className="project-list">
          {projects.map((project) => (
            <ProjectCard project={project} key={project._id || project.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}

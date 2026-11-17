import ProjectCard from "../ProjectCard.jsx";
import { experimentsData } from "../../data/experiments.js";

export const Experiments = () => {
  return (
    <section id="experiments" className="content-section">
      <div>
        <h1 className="section-title">// experiments</h1>
        <div className="project-grid">
          {experimentsData.map((exp) => (
            <ProjectCard
              key={exp.title}
              title={exp.title}
              role={exp.role}
              description={exp.description}
              builtWith={exp.builtWith}
              githubRepoURL={exp.githubRepoURL}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// ProjectList.jsx

import ProjectCard from "./ProjectCard";

const ProjectList = ({ proyectos, eliminar }) => {
  if (proyectos.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">
          📭
        </span>

        <p className="empty-text">
          No hay proyectos aún.
          <br />
          ¡Crea uno nuevo!
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="project-list-title">
        📋 Lista de proyectos
      </h2>

      <div className="project-list">
        {proyectos.map((p) => (
          <ProjectCard
            key={p.id}
            p={p}
            eliminar={eliminar}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
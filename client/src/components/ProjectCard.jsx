// ProjectCard.jsx

import ProgressBar from "./ProgressBar";

const ProjectCard = ({ p, eliminar }) => {
  const getStatusColor = (estado) => {
    const colors = {
      "📅 Planeado": "#f59e0b",
      "⚙️ En desarrollo": "#3b82f6",
      "✅ Terminado": "#22c55e",
    };

    return colors[estado] || "#94a3b8";
  };

  return (
    <div className="project-card">
      <div className="project-card-header">
        <div>
          <h3 className="project-title">
            {p.nombre}
          </h3>

          <span
            className="status-badge"
            style={{
              background: getStatusColor(
                p.estado
              ),
              color: "white",
            }}
          >
            {p.estado}
          </span>
        </div>

        <button
          className="delete-btn"
          onClick={() => eliminar(p.id)}
        >
          ✖
        </button>
      </div>

      <p className="project-description">
        {p.descripcion || "Sin descripción"}
      </p>

      <div className="project-details">
        <span className="project-detail">
          👥 {p.equipo || "Sin equipo"}
        </span>

        <span className="project-detail">
          {p.area}
        </span>

        {p.fecha && (
          <span className="project-detail">
            📅 {p.fecha}
          </span>
        )}
      </div>

      <ProgressBar progreso={p.avance} />
    </div>
  );
};

export default ProjectCard;
const ProgressBar = ({ progreso }) => {
  const progresoSeguro = Math.min(Math.max(Number(progreso) || 0, 0), 100);

  const getColor = (progreso) => {
    if (progreso < 30) return "#ff6b6b";
    if (progreso < 70) return "#f59e0b";
    return "#22c55e";
  };

  return (
    <div className="progress-container">
      <div className="progress-label">
        <span className="progress-text">
          📈 Progreso del proyecto
        </span>

        <strong>{progresoSeguro}%</strong>
      </div>

      <div className="progress-bg">
        <div
          className="progress-fill"
          style={{
            width: `${progresoSeguro}%`,
            background: getColor(progresoSeguro),
          }}
        >
          {progresoSeguro > 15 && `${progresoSeguro}%`}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
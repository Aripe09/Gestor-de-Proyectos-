import { useState } from "react";

const ProjectForm = ({ agregar }) => {
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    equipo: "",
    area: "🌐 Web",
    avance: "",
    fecha: "",
    estado: "📅 Planeado",
  });

  const [errores, setErrores] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    setErrores({
      ...errores,
      [name]: "",
    });
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!form.nombre.trim()) {
      nuevosErrores.nombre = "Falta el nombre del proyecto";
    }

    if (!form.descripcion.trim()) {
      nuevosErrores.descripcion = "Falta la descripción del proyecto";
    }

    if (!form.equipo.trim()) {
      nuevosErrores.equipo = "Falta el equipo responsable";
    }

    if (form.avance === "") {
      nuevosErrores.avance = "Falta el porcentaje de avance";
    } else if (isNaN(Number(form.avance))) {
      nuevosErrores.avance = "El avance debe ser un número";
    } else if (Number(form.avance) < 0) {
      nuevosErrores.avance = "El avance no puede ser menor a 0";
    } else if (Number(form.avance) > 100) {
      nuevosErrores.avance = "El avance no puede ser mayor a 100%";
    }

    if (!form.fecha) {
      nuevosErrores.fecha = "Falta la fecha límite del proyecto";
    }

    setErrores(nuevosErrores);

    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    agregar({
      ...form,
      avance: Number(form.avance),
    });

    setForm({
      nombre: "",
      descripcion: "",
      equipo: "",
      area: "🌐 Web",
      avance: "",
      fecha: "",
      estado: "📅 Planeado",
    });

    setErrores({});
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h2 className="section-title">
        ✨ Registrar nuevo proyecto
      </h2>

      <input
        className="form-input"
        name="nombre"
        placeholder="📝 Nombre del proyecto"
        value={form.nombre}
        onChange={handleChange}
      />
      {errores.nombre && (
        <p className="error-text">{errores.nombre}</p>
      )}

      <textarea
        className="form-textarea"
        name="descripcion"
        placeholder="📑 Descripción"
        value={form.descripcion}
        onChange={handleChange}
      />
      {errores.descripcion && (
        <p className="error-text">{errores.descripcion}</p>
      )}

      <input
        className="form-input"
        name="equipo"
        placeholder="👥 Equipo responsable"
        value={form.equipo}
        onChange={handleChange}
      />
      {errores.equipo && (
        <p className="error-text">{errores.equipo}</p>
      )}

      <div className="form-row">
        <select
          className="form-select"
          name="area"
          value={form.area}
          onChange={handleChange}
        >
          <option>🌐 Web</option>
          <option>📱 Móvil</option>
          <option>🔌 IoT</option>
          <option>🧠 IA</option>
          <option>💾 Bases de datos</option>
          <option>🌍 Redes</option>
        </select>

        <div>
          <input
            className="form-input"
            type="text"
            name="avance"
            placeholder="📈 Avance del 0 al 100"
            value={form.avance}
            onChange={handleChange}
          />
          {errores.avance && (
            <p className="error-text">{errores.avance}</p>
          )}
        </div>
      </div>

      <div className="form-row">
        <div>
          <label className="form-label">
            📅 Fecha límite del proyecto
          </label>

          <input
            className="form-input"
            type="date"
            name="fecha"
            value={form.fecha}
            onChange={handleChange}
          />
          {errores.fecha && (
            <p className="error-text">{errores.fecha}</p>
          )}
        </div>

        <div>
          <label className="form-label">
            📌 Estado
          </label>

          <select
            className="form-select"
            name="estado"
            value={form.estado}
            onChange={handleChange}
          >
            <option>📅 Planeado</option>
            <option>⚙️ En desarrollo</option>
            <option>✅ Terminado</option>
          </select>
        </div>
      </div>

      <button className="form-button">
        ➕ Agregar Proyecto
      </button>
    </form>
  );
};

export default ProjectForm;
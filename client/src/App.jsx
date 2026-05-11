import { useState } from "react";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import Chat from "./components/Chat";

function App() {
  const [proyectos, setProyectos] = useState([]);

  const agregarProyecto = (proyecto) => {
    const nuevoProyecto = {
      ...proyecto,
      id: Date.now(),
    };
    setProyectos([...proyectos, nuevoProyecto]);
  };

  const eliminarProyecto = (id) => {
    setProyectos(proyectos.filter((p) => p.id !== id));
  };

  return (
    <div style={styles.app}>
      <div style={styles.container}>
        <Header />
        <div style={styles.mainGrid}>
          <div style={styles.formSection}>
            <ProjectForm agregar={agregarProyecto} />
          </div>
          <div style={styles.listSection}>
            <ProjectList proyectos={proyectos} eliminar={eliminarProyecto} />
          </div>
        </div>
        <Chat />
      </div>
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #D4E8FC 0%, #B5D4F0 100%)", // Azul clarito suave
    padding: "30px",
  },
  container: {
    maxWidth: "1600px",
    margin: "0 auto",
  },
  mainGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1.5fr",
    gap: "30px",
    marginBottom: "40px",
  },
  formSection: {
    background: "white",
    borderRadius: "24px",
    padding: "35px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
  },
  listSection: {
    background: "white",
    borderRadius: "24px",
    padding: "35px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
  },
};

export default App;
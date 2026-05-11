import { useEffect, useState } from "react";
import Chat from "../components/Chat";
import Header from "../components/Header";
import ProjectForm from "../components/ProjectForm";
import ProjectList from "../components/ProjectList";

const API = "http://10.19.144.172:4000";

const Home = () => {
  const [proyectos, setProyectos] = useState([]);

  const obtenerProyectos = async () => {
    try {
      const res = await fetch(`${API}/proyectos`);
      const data = await res.json();
      setProyectos(data);
    } catch (error) {
      console.error("Error al obtener:", error);
    }
  };

  useEffect(() => {
    obtenerProyectos();
  }, []);

  const agregar = async (nuevo) => {
    try {
      const res = await fetch(`${API}/proyectos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(nuevo),
      });

      const data = await res.json();
      setProyectos([...proyectos, data]);
    } catch (error) {
      console.error("Error al agregar:", error);
    }
  };

  const eliminar = async (id) => {
    try {
      await fetch(`${API}/proyectos/${id}`, {
        method: "DELETE",
      });

      setProyectos(proyectos.filter((p) => p.id !== id));
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  return (
    <div className="app">
      <Header />

      <div className="main-content">
        <ProjectForm agregar={agregar} />

        <div className="project-list-container">
          <ProjectList
            proyectos={proyectos}
            eliminar={eliminar}
          />
        </div>
      </div>

      <Chat />
    </div>
  );
};

export default Home;
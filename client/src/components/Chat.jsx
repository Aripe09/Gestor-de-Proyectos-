// Chat.jsx

import { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io(`http://${window.location.hostname}:4000`);

const Chat = () => {
  const [usuario, setUsuario] = useState("");
  const [equipo, setEquipo] = useState("");
  const [texto, setTexto] = useState("");
  const [mensajes, setMensajes] = useState([]);

  useEffect(() => {
    socket.on("recibir-mensaje", (msg) => {
      setMensajes((prev) => [...prev, msg]);
    });

    socket.on("mensaje-sistema", (msg) => {
      setMensajes((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("recibir-mensaje");
      socket.off("mensaje-sistema");
    };
  }, []);

  const enviarMensaje = () => {
    if (!usuario || !equipo || !texto) return;

    socket.emit("enviar-mensaje", {
      usuario,
      equipo,
      texto,
    });

    setTexto("");
  };

  return (
    <div className="chat-container">
      <h2 className="chat-title">
        💬 Chat NGN
      </h2>

      <div className="chat-user-info">
        <input
          className="chat-input"
          placeholder="👤 Tu nombre"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />

        <input
          className="chat-input"
          placeholder="🖥️ Equipo (PC1, PC2...)"
          value={equipo}
          onChange={(e) => setEquipo(e.target.value)}
        />
      </div>

      <div className="chat-messages">
        {mensajes.map((m, i) => (
          <div key={i} className="chat-message">
            <div className="chat-message-header">
              <span className="chat-user">
                <strong>{m.usuario}</strong>{" "}
                ({m.equipo || "Sistema"})
              </span>

              <span className="chat-time">
                [{m.fecha}]
              </span>
            </div>

            <p className="chat-text">
              {m.texto}
            </p>
          </div>
        ))}
      </div>

      <div className="chat-send-box">
        <input
          className="chat-message-input"
          placeholder="✏️ Escribe mensaje..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && enviarMensaje()
          }
        />

        <button
          className="chat-send-btn"
          onClick={enviarMensaje}
        >
          📤 Enviar
        </button>
      </div>
    </div>
  );
};

export default Chat;
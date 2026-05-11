const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

let proyectos = [];

// 🔴 SERVIDOR HTTP
const server = http.createServer(app);

// 🔴 SOCKET.IO
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});


// 🟢 API PROYECTOS
app.get("/proyectos", (req, res) => {
  res.json(proyectos);
});

app.post("/proyectos", (req, res) => {
  const nuevo = { ...req.body, id: Date.now() };
  proyectos.push(nuevo);
  res.json(nuevo);
});

app.delete("/proyectos/:id", (req, res) => {
  proyectos = proyectos.filter(p => p.id != req.params.id);
  res.send("Eliminado");
});


// 🔵 CHAT NGN COMPLETO
io.on("connection", (socket) => {
  console.log("🟢 Cliente conectado:", socket.id);

  // mensaje de bienvenida
  socket.emit("mensaje-sistema", {
    usuario: "Servidor NGN",
    texto: "Te has conectado al chat",
    fecha: new Date().toLocaleTimeString()
  });

  // avisar a otros
  socket.broadcast.emit("mensaje-sistema", {
    usuario: "Servidor NGN",
    texto: "Un nuevo usuario se ha conectado",
    fecha: new Date().toLocaleTimeString()
  });

  // recibir mensaje
  socket.on("enviar-mensaje", (msg) => {
    console.log("📩 Mensaje:", msg);

    io.emit("recibir-mensaje", {
      id: Date.now(),
      usuario: msg.usuario,
      equipo: msg.equipo,
      texto: msg.texto,
      fecha: new Date().toLocaleTimeString()
    });
  });

  socket.on("disconnect", () => {
    console.log("🔴 Cliente desconectado:", socket.id);

    socket.broadcast.emit("mensaje-sistema", {
      usuario: "Servidor NGN",
      texto: "Un usuario se desconectó",
      fecha: new Date().toLocaleTimeString()
    });
  });
});


// 🔥 IMPORTANTE PARA RED LOCAL
server.listen(4000, "0.0.0.0", () => {
  console.log("Servidor en http://localhost:4000");
});
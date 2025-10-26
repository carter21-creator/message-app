// Simple Message App Backend (Node.js + Socket.io)

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static("public")); // serve your HTML/CSS/JS

const server = http.createServer(app);
const io = new Server(server);

let messages = [];

io.on("connection", (socket) => {
  console.log("New user connected:", socket.id);

  // Send chat history to new user
  socket.emit("init", messages);

  // When someone sends a message
  socket.on("send-chat-message", (data) => {
    const msg = { name: data.name, message: data.message };
    messages.push(msg);
    io.emit("chat-message", msg); // broadcast to everyone
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);

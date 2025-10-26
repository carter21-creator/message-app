const socket = io();

const messagesDiv = document.getElementById("messages");
const form = document.getElementById("messageForm");
const nameInput = document.getElementById("name");
const msgInput = document.getElementById("message");

function addMessage(name, text) {
  const div = document.createElement("div");
  div.classList.add("message");
  div.innerHTML = `<strong>${name}:</strong> ${text}`;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Load history
socket.on("init", (history) => {
  history.forEach((m) => addMessage(m.name, m.message));
});

// New message from server
socket.on("chat-message", (data) => {
  if (data.id === socket.id) {
    addMessage("You", data.message);
  } else {
    addMessage(data.name, data.message);
  }
});


// Send message
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const message = msgInput.value.trim();
  if (!name || !message) return;

  socket.emit("send-chat-message", { name, message });
  addMessage("You", message);
  msgInput.value = "";
});

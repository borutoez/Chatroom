const express = require("express");
const path = require("path");
const http = require("http");

const app = express();
const server = http.createServer(app);
const io = require("socket.io")(server);

app.use(express.static(path.join(__dirname, "/public")));

io.on("connection", (socket) => {
    console.log("A user connected");

    socket.on("newuser", (username) => {
        socket.username = username;
        socket.broadcast.emit("update", `${username} joined the chat`);
        socket.emit("update", `Welcome to the chat, ${username}!`);
    });

    socket.on("exituser", (username) => {
        socket.broadcast.emit("update", `${username} left the chat`);
    });

    socket.on("chat", (message) => {
        socket.broadcast.emit("chat", message);
    });

    socket.on("disconnect", () => {
        if (socket.username) {
            socket.broadcast.emit("update", `${socket.username} disconnected`);
        }
    });
});

server.listen(5000, () => {
    console.log(" Server running on http://localhost:5000");
});

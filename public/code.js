(function () {
    const app = document.querySelector(".app");
    const socket = io();

    let uname;

    // Join chat
    app.querySelector("#join-user").addEventListener("click", function () {
        let username = app.querySelector("#username").value.trim();
        if (username.length === 0) {
            alert("Please enter a username!");
            return;
        }
        uname = username;
        socket.emit("newuser", uname);
        app.querySelector(".join-screen").classList.remove("active");
        app.querySelector(".chat-screen").classList.add("active");
    });

    // Send message
    app.querySelector("#send-message").addEventListener("click", sendMessage);

    app.querySelector("#message-input").addEventListener("keypress", function (e) {
        if (e.key === "Enter") sendMessage();
    });

    function sendMessage() {
        let message = app.querySelector("#message-input").value.trim();
        if (message.length === 0) return;

        renderMessage("my", {
            username: uname,
            text: message,
        });

        socket.emit("chat", {
            username: uname,
            text: message,
        });

        app.querySelector("#message-input").value = "";
    }

    // Listen for messages from server
    socket.on("chat", function (data) {
        renderMessage("other", data);
    });

    // Listen for updates
    socket.on("update", function (message) {
        renderMessage("update", message);
    });

    // Exit chat
    app.querySelector("#exit-chat").addEventListener("click", function () {
        socket.emit("exituser", uname);
        window.location.href = window.location.href; 
    });

    function renderMessage(type, message) {
        let messageContainer = app.querySelector(".messages");
        let el = document.createElement("div");

        if (type === "my") {
            el.setAttribute("class", "message my-message");
            el.innerHTML = `
                <div>
                    <div class="name">You</div>
                    <div class="text">${message.text}</div>
                </div>
            `;
        } else if (type === "other") {
            el.setAttribute("class", "message other-message");
            el.innerHTML = `
                <div>
                    <div class="name">${message.username}</div>
                    <div class="text">${message.text}</div>
                </div>
            `;
        } else if (type === "update") {
            el.setAttribute("class", "update");
            el.innerText = message;
        }

        messageContainer.appendChild(el);
        messageContainer.scrollTop = messageContainer.scrollHeight;
    }
})();

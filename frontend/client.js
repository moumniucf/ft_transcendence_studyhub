const { io } = require("socket.io-client");

const TOKEN = "1234";

const socket = io("https://localhost:8443/", {
    rejectUnauthorized: false,
    
    extraHeaders: {
        Cookie: `token=${TOKEN}`
    },
    
    transports: ['polling', 'websocket'],
    withCredentials: true
});


socket.on("connect", () => {
    console.log("🟢 Connected successfully! Socket ID:", socket.id);
});

socket.on("connect_error", (err) => {
    console.error("🔴 Connection Error:", err.message);
});

socket.on("disconnect", (reason) => {
    console.log("⚪ Disconnected:", reason);
});
// Minimal WebSocket-based signaling server for demo
// Run with: node server/signaling.js

const WebSocket = require("ws");
const https = require("https");
const fs = require("fs");
const path = require("path");

const port = 8888;

let server;
let wss;

try {
  // Try to create HTTPS server with SSL certificates
  const keyPath = path.join(__dirname, "..", "certs", "key.pem");
  const certPath = path.join(__dirname, "..", "certs", "cert.pem");

  if (fs.existsSync(keyPath) && fs.existsSync(certPath)) {
    const httpsOptions = {
      key: fs.readFileSync(keyPath),
      cert: fs.readFileSync(certPath),
    };

    server = https.createServer(httpsOptions);
    wss = new WebSocket.Server({ server });

    server.listen(port, () => {
      console.log(
        "🔒 Secure signaling server listening on wss://0.0.0.0:" + port
      );
    });
  } else {
    // Fallback to regular WebSocket
    console.log("⚠️  SSL certificates not found, using regular WebSocket");
    wss = new WebSocket.Server({ port });
    console.log("Signaling server listening on ws://0.0.0.0:" + port);
  }
} catch (error) {
  console.log(
    "❌ Failed to start secure signaling server, falling back to regular WebSocket"
  );
  console.log("Error:", error.message);
  wss = new WebSocket.Server({ port });
  console.log("Signaling server listening on ws://0.0.0.0:" + port);
}

// rooms map roomId => Set of sockets
const rooms = new Map();

wss.on("connection", (ws) => {
  console.log("🔗 New client connected");
  console.log("📊 Total connected clients:", wss.clients.size);

  ws.on("message", (msg) => {
    try {
      const data = JSON.parse(msg);
      const { type, room, payload } = data;

      console.log("📨 Received message:", { type, room, user: payload?.user });

      if (!room) return;

      if (type === "join") {
        if (!rooms.has(room)) rooms.set(room, new Set());
        rooms.get(room).add(ws);
        ws.room = room;
        console.log(
          `✅ Client ${payload?.user || "unknown"} joined room ${room} (${
            rooms.get(room).size
          } total clients)`
        );
        return;
      }

      // broadcast to other clients in the room
      const peers = rooms.get(room) || new Set();
      console.log(
        `📤 Broadcasting ${type} to ${
          peers.size - 1
        } other clients in room ${room}`
      );
      for (const client of peers) {
        if (client !== ws && client.readyState === WebSocket.OPEN) {
          console.log(`  ↳ Sending ${type} to peer in ${room}`);
          try {
            client.send(JSON.stringify({ type, payload }));
          } catch (sendErr) {
            console.error("Error sending to peer", sendErr);
          }
        }
      }
    } catch (e) {
      console.error("Invalid message", e);
    }
  });

  ws.on("close", () => {
    const room = ws.room;
    console.log("Client disconnected from", room || "(no-room)");
    if (room && rooms.has(room)) {
      console.log(
        `  Room ${room} had ${rooms.get(room).size} clients, removing one`
      );
      rooms.get(room).delete(ws);
      if (rooms.get(room).size === 0) {
        console.log(`  Room ${room} is now empty, deleting`);
        rooms.delete(room);
      } else {
        console.log(`  Room ${room} now has ${rooms.get(room).size} clients`);
      }
    }
  });
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception in signaling server:", err);
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection in signaling server:", reason);
});

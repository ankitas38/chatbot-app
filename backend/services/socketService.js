const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { processMessage } = require("./chatService");
module.exports = (httpServer) => {
  const io = new Server(httpServer, {
    cors: { origin: process.env.CLIENT_URL },
  });
  io.use(async (socket, next) => {
    try {
      const decoded = jwt.verify(socket.handshake.auth.token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select("-password");
      if (!user) return next(new Error("Unauthorized"));
      socket.user = user;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });
  io.on("connection", (socket) => {
    socket.on("send_message", async ({ conversationId, content, category, topic }) => {
      try {
        socket.emit("typing", true);
        const result = await processMessage({
          user: socket.user,
          conversationId,
          content,
          category,
          topic,
        });
        socket.emit("receive_message", result);
      } catch (err) {
        socket.emit("chat_error", err.message);
      } finally {
        socket.emit("typing", false);
      }
    });
  });
  return io;
};
const { Server } = require("socket.io");
const redis = require("../config/redis");
const { Message } = require("../models");
const { Op } = require("sequelize");

let io;

function initSocket(server) {
  io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("Connected:", socket.id);

    // ================= USER ONLINE =================
    socket.on("user_online", async (userId) => {
      socket.userId = String(userId);

      await redis.set(`user:${userId}`, socket.id);

      await emitOnlineUsers(io);
    });

    // ================= DISCONNECT =================
    socket.on("disconnect", async () => {
      if (!socket.userId) return;

      await redis.del(`user:${socket.userId}`);

      await emitOnlineUsers(io);
    });



    // ================= JOIN GROUP =================
    socket.on("join-group", (groupId) => {
      socket.join(groupId);

      console.log(`User ${socket.id} joined group ${groupId}`);
    });

    // ================= GROUP MESSAGE =================
    socket.on("group-message", (data) => {
      io.to(data.groupId).emit("receive-group-message", {
        senderId: data.senderId,
        message: data.message,
        groupId: data.groupId,
      });
    });


    // ================= SINGLE MESSAGE =================
    socket.on("send_message", async ({ senderId, receiverId, message }) => {
  const newMessage = await Message.create({
    senderId,
    receiverId,
    message,
    type:"text",
    status: "sent",
  });

  // SINGLE TICK (sender ko)
  socket.emit("message_sent", newMessage);

  const receiverSocket = await redis.get(`user:${receiverId}`);

  if (receiverSocket) {
    io.to(receiverSocket).emit("receive_message", newMessage);

    // DOUBLE TICK
    newMessage.status = "delivered";
    await newMessage.save();

    socket.emit("message_status", {
      messageId: newMessage._id,
      status: "delivered",
    });
  }
});

   
    // ================= MESSAGE SEEN =================
    socket.on("message_seen", async ({ messageId }) => {
  const message = await Message.findByIdAndUpdate(
    messageId,
    { status: "read" },
    { new: true }
  );

  const senderSocket = await redis.get(`user:${message.senderId}`);

  if (senderSocket) {
    io.to(senderSocket).emit("message_status", {
      messageId,
      status: "read",
    });
  }
});
    // ================= TYPING =================
    socket.on("typing", async (data) => {
      console.log("typing");

      const receiverSocket = await redis.get(`user:${data.receiverId}`);
      console.log("Receiver Socket:", receiverSocket);
      if (receiverSocket) {
        io.to(receiverSocket).emit("typing", {
          senderId: data.senderId,
        });
      }
    });

    // ================= STOP TYPING =================
    socket.on("stop_typing", async (data) => {
      const receiverSocket = await redis.get(`user:${data.receiverId}`);

      if (receiverSocket) {
        io.to(receiverSocket).emit("stop_typing", {
          senderId: data.senderId,
        });
      }
    });
  });
}

async function emitOnlineUsers(io) {
  const keys = await redis.keys("user:*");

  const onlineUsers = keys.map((k) => k.split(":")[1]);

  io.emit("online_users_list", onlineUsers);
}

module.exports = { initSocket };
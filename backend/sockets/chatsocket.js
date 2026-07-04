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

    socket.on("send_message", async (data) => {
      const { senderId, receiverId, message, id } = data
      // const newMessage = await Message.create({
      //   senderId,
      //   receiverId,
      //   message,
      //   type: "text",
      //   status: "sent",
      //

      var newMessage = await Message.findByPk(id);

      // 1. sender ko single tick (sent confirm)
      socket.emit("message_status", {
        messageId: newMessage.id,
        status: "sent",
      });

      const receiverSocket = await redis.get(`user:${receiverId}`);

      if (receiverSocket) {

        // 2. receiver ko message
        io.to(receiverSocket).emit("receive_message", newMessage);

        // 3. mark delivered
        newMessage.status = "delivered";
        await newMessage.save();

        // 4. sender ko double tick
        io.to(receiverSocket).emit("message_status", {
          messageId: newMessage._id,
          status: "delivered",
        });
      }
    });

    socket.on("messages_seen", async ({ senderId, receiverId }) => {

  await Message.updateMany(
    {
      senderId,
      receiverId,
      status: { $ne: "read" }
    },
    { status: "read" }
  );

  const senderSocket = await redis.get(`user:${senderId}`);

  if (senderSocket) {
    io.to(senderSocket).emit("messages_seen", {
      receiverId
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
const { User } = require("../models");
const { Message } = require("../models");
const { Op } = require("sequelize");



exports.getAllUsers = async (req, res) => {
  try {
    const myId = req.user.id;

    const users = await User.findAll({
      where: {
        id: {
          [Op.ne]: myId, // apne aap ko remove kar do
        },
      },
      attributes: ["id", "email", "online","createdAt"],
    });

    return res.status(200).json({
      success: true,
      data: users,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const senderId = req.user?.id; 
    const { receiverId, message } = req.body;

    if (!receiverId || !message) {
      return res.status(400).json({
        success: false,
        message: "receiverId and message required",
      });
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      message,
      type: "text",
      status: "sent",
    });

    return res.status(201).json({
      success: true,
      data: newMessage,
    });

  } catch (error) {
     console.log("SEND MESSAGE ERROR:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const myId = req.user.id;
    const userId = req.params.userId;

    const messages = await Message.findAll({
      where: {
        [Op.or]: [
          {
            senderId: myId,
            receiverId: userId,
          },
          {
            senderId: userId,
            receiverId: myId,
          },
        ],
      },
      order: [["createdAt", "ASC"]],
    });

    return res.status(200).json({
      success: true,
      data: messages,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
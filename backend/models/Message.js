const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Message = sequelize.define("Message", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  senderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  receiverId: {
    type: DataTypes.INTEGER,
    allowNull: true, // null for group
  },

  groupId: {
    type: DataTypes.INTEGER,
    allowNull: true, // null for single chat
  },

  type: {
    type: DataTypes.ENUM("single", "group"),
    allowNull: false,
  },

  message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  isRead: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM("sent", "delivered", "seen"),
    defaultValue: "sent",
  }
},
  {
    timestamps: true
  });


module.exports = Message
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    password: {
      type: DataTypes.STRING, 
      allowNull: false,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    online: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

    socketId: {
      type: DataTypes.STRING, 
      allowNull: true,
    },
  },
  {
    tableName: "users",
    ttimestamps: true 
  }
);

module.exports = User;
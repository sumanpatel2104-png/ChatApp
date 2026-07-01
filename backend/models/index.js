const sequelize = require("../config/db");

const User = require("./Users");
const Group = require("./Group");
const GroupMember = require("./GroupMember");
const Message = require("./Message");


const db = {
  User,
  Group,
  GroupMember,
  Message,
};


User.hasMany(Group, { foreignKey: "createdBy" });
Group.belongsTo(User, { foreignKey: "createdBy" });


Group.belongsToMany(User, {
  through: GroupMember,
  foreignKey: "groupId",
  otherKey: "userId",
});

User.belongsToMany(Group, {
  through: GroupMember,
  foreignKey: "userId",
  otherKey: "groupId",
});


User.hasMany(Message, { foreignKey: "senderId" });
Message.belongsTo(User, { foreignKey: "senderId" });

Group.hasMany(Message, { foreignKey: "groupId" });
Message.belongsTo(Group, { foreignKey: "groupId" });

module.exports = db;
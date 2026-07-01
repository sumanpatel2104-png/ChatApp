const { Group, User, GroupMember, Message } = require("../models");

exports.createGroup = async (req, res) => {
    console.log("✅ createGroup API Hit");
  try {
    const { name, members } = req.body;

    // 🔥 validation
    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    if (!req.user?.id) {
      return res.status(401).json({ message: "Unauthorized user" });
    }

    // 🔥 safe members array
    const memberArray = Array.isArray(members) ? members : [];

    // create group
    const group = await Group.create({
      name,
      createdBy: req.user.id,
    });
  


    // creator + members
    const allMembers = [...memberArray, req.user.id];

   for (const userId of allMembers) {
  const member = await GroupMember.create({
    groupId: group.id,
    userId: Number(userId),
  });

}

    return res.status(201).json({
      success: true,
      data: group,
    });

  } catch (error) {
    console.log("ERROR:", error); // 🔥 debug full error

    return res.status(500).json({
      message: error.message,
    });
  }
};

exports.addMemberToGroup = async (req, res) => {
  try {
    const { groupId } = req.params;
    const { userId } = req.body; // jis user ko add karna hai
    const adminId = req.user.id; // JWT se aayega

    // 1. Check group exists
    const group = await Group.findByPk(groupId);
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    // 2. Check admin (sirf creator add kar sake)
    if (group.createdBy !== adminId) {
      return res.status(403).json({ message: "Only admin can add members" });
    }

    // 3. Check user exists
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 4. Check already member
    const alreadyMember = await GroupMember.findOne({
      where: { groupId, userId },
    });

    if (alreadyMember) {
      return res.status(400).json({ message: "User already in group" });
    }

    // 5. Add member
    const member = await GroupMember.create({
      groupId,
      userId,
      role: "member",
    });

    return res.status(201).json({
      message: "User added to group successfully",
      member,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getMyGroups = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1. user ke saare group membership lo
    const memberships = await GroupMember.findAll({
      where: { userId },
    });

    const groupIds = memberships.map((m) => m.groupId);

    // 2. agar koi group nahi hai
    if (groupIds.length === 0) {
      return res.status(200).json({
        message: "No groups found",
        groups: [],
      });
    }

    // 3. groups fetch karo
    const groups = await Group.findAll({
      where: {
        id: groupIds,
      },
    });

    return res.status(200).json({
      message: "Groups fetched successfully",
      groups,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};


exports.sendGroupMessage = async (req, res) => {
  try {
    const { senderId, receiverId, groupId, message } = req.body;

    let type;

    if (groupId) {
      type = "group";
    } else {
      type = "single";
    }

    const newMsg = await Message.create({
      senderId,
      receiverId: type === "single" ? receiverId : null,
      groupId: type === "group" ? groupId : null,
      type,
      message,
    });

    return res.status(201).json({
      success: true,
      data: newMsg,
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};


exports.getGroupMessages = async (req, res) => {
  
  try {
    const { groupId } = req.params;

    const messages = await Message.findAll({
      where: { groupId },
      order: [["createdAt", "ASC"]],
    });

    return res.json({
      success: true,
      data: messages,
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
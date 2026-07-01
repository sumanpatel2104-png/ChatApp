const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const messageController = require("../controllers/messageController");
const auth = require("../middelware/authmiddelware");
const personalchatController = require("../controllers/personalchatController");


router.post("/register", authController.register);
router.post("/verify-register-otp", authController.verifyRegisterOTP);
router.post("/login", authController.login);
router.get("/users",auth,personalchatController.getAllUsers)
router.post("/message",auth,personalchatController.sendMessage)
router.get("/messages/:userId",auth,personalchatController.getMessages)

router.post("/groups",auth,messageController.createGroup)
router.post("/groups/:groupId/add-member", auth, messageController.addMemberToGroup);
router.get("/getgroups",auth,messageController.getMyGroups)
router.post("/groups/message",messageController.sendGroupMessage)
router.get("/groups/:groupId/messages",messageController.getGroupMessages )

module.exports = router;
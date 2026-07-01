import React, { useEffect, useState, useRef } from "react";
import socket from "../socket/socket";
import API from "../api/axios";
import { BsCheck, BsCheckAll } from "react-icons/bs";

function Chat() {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [currentGroup, setCurrentGroup] = useState(null);
  const [groups, setGroups] = useState([]);
  const [groupName, setGroupName] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [typingUser, setTypingUser] = useState(null);
  const typingTimeoutRef = useRef(null);

  const myId = String(localStorage.getItem("userId"));

  // ================= ONLINE USERS =================
  useEffect(() => {
    if (myId) {
      socket.emit("user_online", myId);
    }

    socket.on("online_users_list", (users) => {
      setOnlineUsers(users.map(String));
    });

    return () => {
      socket.off("online_users_list");
    };
  }, [myId]);

  // ================= USERS =================
  useEffect(() => {
    const fetchUsers = async () => {
      const res = await API.get("/users");
      setUsers(res.data.data);
    };

    fetchUsers();
  }, []);

  // ================= SELECT USER =================
  const selectUser = (user) => {
    setCurrentGroup(null);
    setCurrentUser(user);

    API.get(`/messages/${user.id}`)
      .then((res) => setMessages(res.data.data))
      .catch(console.log);
  };

  // GROUPS
  const createGroup = async () => {
    try {
      const res = await API.post("/groups", {
        name: "",
        members: [],
      });

      console.log(res.data);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await API.get("/getgroups");
        setGroups(res.data.groups || []);
      } catch (err) {
        console.log(err);
      }
    };

    fetchGroups();
  }, []);

  // ================= SEND MESSAGE =================
  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      if (currentUser) {
        const data = {
          senderId: Number(myId),
          receiverId: Number(currentUser.id),
          message,
        };

        const res = await API.post("/message", data);
        socket.emit("send_message", res.data.data);
      }

      else if (currentGroup) {
        const data = {
          senderId: Number(myId),
          groupId: currentGroup.id,
          message,
        };

        const res = await API.post("/groups/message", data);
        setMessages((prev) => [...prev, res.data.data]);
        socket.emit("group_message", res.data.data);
      }

      setMessage("");
    } catch (err) {
      console.log(err);
    }
  };

  // ================= RECEIVE MESSAGE =================
  useEffect(() => {
    // ================= RECEIVE PRIVATE MESSAGE =================
    const handleReceiveMessage = (data) => {
      setMessages((prev) => [...prev, data]);
    };

    // ================= GROUP MESSAGE =================
    const handleGroupMessage = (data) => {
      if (currentGroup?.id === data.groupId) {
        setMessages((prev) => [...prev, data]);
      }
    };

    // ================= MESSAGE SENT (SELF MESSAGE + SINGLE TICK) =================
    const handleMessageSent = (data) => {
      setMessages((prev) => [...prev, data]);
    };

    // ================= MESSAGE STATUS (DELIVERED / READ) =================
    const handleMessageStatus = ({ messageId, status }) => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg._id === messageId
            ? { ...msg, status }
            : msg
        )
      );
    };

    socket.on("receive_message", handleReceiveMessage);
    socket.on("group_receive_message", handleGroupMessage);
    socket.on("message_sent", handleMessageSent);
    socket.on("message_status", handleMessageStatus);

    return () => {
      socket.off("message_sent", handleMessageSent);
      socket.off("message_status", handleMessageStatus);
    };
  }, [currentGroup]);

  const handleGroupClick = async (group) => {
    setCurrentUser(null);
    setCurrentGroup(group);
    setMessages([]);

    try {
      const res = await API.get(`/groups/${group.id}/messages`);
      console.log(res.data);

      setMessages(res.data.data || []);
    } catch (err) {
      console.log(err);
      setMessages([]);
    }
  };
  const formatDate = (dateString) => {
    const date = new Date(dateString);

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  useEffect(() => {
    socket.on("typing", (data) => {
      console.log("Typing received:", data);
      console.log("senderId:", Number(data.senderId));
      console.log("currentUserId:", Number(currentUser?.id));

      if (Number(data.senderId) === Number(currentUser?.id)) {
        console.log("Setting typing user");
        setTypingUser(data.senderId);
      }
    });

    socket.on("stop_typing", (data) => {
      console.log("Stop typing:", data);
      setTypingUser(null);
    });

    return () => {
      socket.off("typing");
      socket.off("stop_typing");
    };
  }, [currentUser]);

  useEffect(() => {
    console.log("typingUser:", typingUser);
  }, [typingUser]);
  const handleTyping = (e) => {
    setMessage(e.target.value);

    if (!currentUser) return;

    socket.emit("typing", {
      senderId: myId,
      receiverId: currentUser.id,
    });

    clearTimeout(typingTimeoutRef.current);

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop_typing", {
        senderId: myId,
        receiverId: currentUser.id,
      });
    }, 10000);
  };


  return (
    <div className="h-screen flex bg-[#e5ddd5]">

      {/* ================= SIDEBAR ================= */}
      <div className="w-1/4 bg-white border-r flex flex-col">

        <div className="p-4 bg-[#075e54] text-white font-bold">
          WhatsApp Clone
        </div>

        {/* ================= GROUPS ================= */}
        <div className="p-2 border-b">
          <button
            onClick={createGroup}
            className="w-full bg-green-500 text-white p-2 rounded"
          >
            + Create Group
          </button>
        </div>

        <div className="p-2 text-xs text-gray-500 border-b">
          Group Users
        </div>

        <div className="p-2 space-y-2">
          {groups && groups.length > 0 ? (
            groups.map((group) => (
              <div
                key={group.id}
                onClick={() => handleGroupClick(group)}
                className={`p-3 hover:bg-gray-100 cursor-pointer rounded ${currentGroup?.id === group.id ? "bg-green-100" : "bg-gray-50"
                  }`}
              >
                {group.name}
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">No groups available</p>
          )}
        </div>

        {/* ================= SINGLE USERS ================= */}
        <div className="p-2 text-xs text-gray-500 border-b">
          Single Users
        </div>

        {users.map((user) => {
          return (
            <div
              key={user.id}
              onClick={() => selectUser(user)}
              className="flex justify-between items-center p-3 hover:bg-gray-100 cursor-pointer rounded"
            >
              <div>
                <div className="font-medium">{user.email}</div>
                <div className="text-xs">
                  {onlineUsers.includes(String(user.id)) ? (
                    <span className="text-green-500">Online</span>
                  ) : (
                    <span className="text-gray-400">Offline</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}

      </div>

      {/* ================= CHAT ================= */}
      <div className="flex flex-col flex-1">

        {/* HEADER */}
        <div className="h-14 bg-[#075e54] text-white flex items-center px-4">
          {currentGroup
            ? currentGroup.name
            : currentUser?.email || "Select Chat"}
        </div>

        {/* MESSAGES */}
        <div className="flex-1 p-4 overflow-y-auto">
          {messages.map((msg, i) => {
            const isMe = Number(msg.senderId) === Number(myId);

            return (
              <div
                key={i}
                className={`flex mb-2 ${isMe ? "justify-end" : "justify-start"}`}
              >
                {/* MESSAGE BUBBLE */}
                <div
                  className={`px-4 py-2 rounded-lg max-w-xs break-words ${isMe
                      ? "bg-green-500 text-white rounded-br-none"
                      : "bg-white text-black rounded-bl-none shadow"
                    }`}
                >
                  {/* MESSAGE TEXT */}
                  <div>{msg.message}</div>

                  {/* TIME + TICK (IMPORTANT PART) */}
                  <div className="flex items-center justify-end gap-1 text-xs mt-1 opacity-80">
                    <span>
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>

                    {isMe && (
                      <span className="ml-1">
                        {/* yaha tick component aayega */}
                        {msg.status === "sent" && "✓"}
                        {msg.status === "delivered" && "✓✓"}
                        {msg.status === "read" && (
                          <span className="text-blue-300">✓✓</span>
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* INPUT */}
        <div className="p-3 flex gap-2 bg-gray-100">
          {typingUser && (
            <div className="text-lg text-gray-500 ml-2 mb-1">
              typing..
            </div>
          )}
          <input
            value={message}
            onChange={handleTyping}
            className="flex-1 px-3 py-2 rounded-full focus:outline-none"
            placeholder="Type..."
          />

          <button
            onClick={sendMessage}
            className="bg-green-600 text-white px-4 py-2 rounded-full"
          >
            Send
          </button>
        </div>

      </div>

    </div>
  );
}

export default Chat;
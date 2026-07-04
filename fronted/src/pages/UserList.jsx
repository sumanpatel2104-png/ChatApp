import { useState, useEffect, useRef } from "react";
import API from "../api/axios";
import socket from "../socket/socket";

function Chat() {
  const [users, setUsers] = useState([])
  const [groups, setGroups] = useState([])
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [activeChatType, setActiveChatType] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [messages, setMessages] = useState([])
  const [text, setText] = useState("");

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) return;
    socket.connect();
    socket.emit("user_online", userId);
    return () => {
      socket.disconnect();
    };
  }, [userId]);

  useEffect(() => {
    console.log("recive message")
    socket.on("message_status", ({ messageId, status }) => {
      console.log("Status update:", messageId, status);

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId
            ? { ...msg, status }
            : msg
        )
      );
    });

    return () => {
      socket.off("message_status");
    };
  }, []);

  useEffect(() => {
    console.log("recive message")
    socket.on("messages_seen", ({ receiverId }) => {
      console.log("All messages seen by:", receiverId);

      setMessages((prev) =>
        prev.map((msg) =>
          msg.receiverId === receiverId
            ? { ...msg, status: "read" }
            : msg
        )
      );
    });

    return () => {
      socket.off("messages_seen");
    };
  }, []);

  useEffect(() => {
    console.log("recive message")
    socket.on("receive_message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);


  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await API.get("/users");
        setUsers(res.data.data);
      } catch (err) {
        console.log("Users error:", err);
      }
    };
    fetchUsers();
  }, []);
  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await API.get("/getgroups");
        setGroups(res.data.groups);
      } catch (err) {
        console.log("Users error:", err);
      }
    };
    fetchGroups();
  }, []);
  const handleUserSelect = (user) => {
    setSelectedUser(user);
    setSelectedGroup(null);
    setActiveChatType("user");
  };
  const handleGroupSelect = (group) => {
    setSelectedGroup(group);
    setSelectedUser(null);
    setActiveChatType("group");
  };

  useEffect(() => {
    socket.on("online_users_list", (users) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.off("online_users_list");
    };
  }, []);

  const sendMessage = async () => {
    if (!text.trim()) return;

    try {
      const res = await API.post("/groups/message", {
        senderId: userId,
        receiverId: selectedUser._id,
        message: text,
      });
      console.log(res.data.data);

      // message UI me add karo
      setMessages((prev) => [...prev, res.data]);

      setText("");
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="h-screen flex bg-gray-200">

      {/* SIDEBAR */}
      <div className="w-1/4 bg-white border-r flex flex-col">

        <div className="p-4 bg-green-700 text-white font-bold">
          Chat App
        </div>

        <div className="p-2 border-b">
          <button className="w-full bg-green-500 text-white p-2 rounded">
            + Create Group
          </button>
        </div>

        <div className="p-2 text-xs text-gray-500 border-b">
          Groups
        </div>

        <div className="p-2 space-y-2">
          {groups?.map((group) => (
            <div key={group.id}
              onClick={() => handleGroupSelect(group)}
              className="p-3 bg-gray-100 rounded">
              {group.name}
            </div>
          ))}
        </div>

        <div className="p-2 text-xs text-gray-500 border-b">
          Users
        </div>

        <div className="p-2 space-y-2">
          {users?.map((user) => {
            const isOnline = onlineUsers.includes(String(user.id));

            return (
              <div
                key={user.id}
                onClick={() => handleUserSelect(user)}
                className="p-3 bg-gray-100 rounded cursor-pointer"
              >
                <div>{user.email}</div>

                <div className={isOnline ? "text-green-500" : "text-gray-400"}>
                  {isOnline ? "🟢 Online" : "⚪ Offline"}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex flex-col flex-1">

        {/* HEADER */}
        <div className="h-14 bg-green-700 text-white flex items-center px-4">
          {activeChatType === "user" && selectedUser && (
            <span>Chat with {selectedUser.email}</span>
          )}

          {activeChatType === "group" && selectedGroup && (
            <span>Group: {selectedGroup.name}</span>
          )}

          {!activeChatType && <span>Select a chat</span>}
        </div>

        {/* MESSAGES */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.senderId === userId ? "justify-end" : "justify-start"
                }`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-xs ${msg.senderId === userId
                    ? "bg-green-500 text-white"
                    : "bg-white"
                  }`}
              >
                <p>{msg.message}</p>

                {/* TICKS */}
                {msg.senderId === userId && (
                  <div className="text-right text-xs">
                    {msg.status === "sent" && "✓"}
                    {msg.status === "delivered" && "✓✓"}
                    {msg.status === "read" && (
                      <span className="text-blue-400">✓✓</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

        </div>

        {/* INPUT */}
        <div className="p-3 flex gap-2 bg-gray-100">

          <input
            className="flex-1 px-3 py-2 rounded-full border focus:outline-none"
            placeholder="Type message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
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
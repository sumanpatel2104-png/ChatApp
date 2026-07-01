import React from "react";
import ChatInput from "./ChatInput";

function GroupChat({
  currentGroup,
  messages,
  myId,
  message,
  setMessage,
  sendMessage,
}) {
  return (
    <div className="flex flex-col flex-1">

      {/* Header */}
      <div className="h-14 bg-[#075e54] text-white flex items-center px-4">
        {currentGroup?.name || "Select Group"}
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto">
        {messages.map((msg, i) => {
          const isMe = Number(msg.senderId) === Number(myId);

          return (
            <div
              key={i}
              className={`flex mb-2 ${
                isMe ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-xs break-words ${
                  isMe
                    ? "bg-green-500 text-white rounded-br-none"
                    : "bg-white text-black rounded-bl-none shadow"
                }`}
              >
                {msg.message}
              </div>
            </div>
          );
        })}
      </div>

      {/* Message Input */}
     <ChatInput
  message={message}
  setMessage={setMessage}
  sendMessage={sendMessage}
/>

    </div>
  );
}

export default GroupChat;
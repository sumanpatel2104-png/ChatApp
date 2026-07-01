import React from "react";

function ChatInput({
  message,
  setMessage,
  sendMessage,
}) {
  return (
    <div className="p-3 flex gap-2 bg-gray-100">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="flex-1 px-3 py-2 rounded-full focus:outline-none border"
        placeholder="Type a message..."
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
      />

      <button
        onClick={sendMessage}
        className="bg-green-600 text-white px-4 py-2 rounded-full"
      >
        Send
      </button>
    </div>
  );
}

export default ChatInput;
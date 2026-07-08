import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { chatWithAI } from "../../services/aiChatService";

function AIChat() {
  const { token } = useAuth();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! Ask me anything about your postal dashboard.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const response = await chatWithAI(token, message);

      const aiMessage = {
        sender: "ai",
        text: response.data.reply,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Sorry, something went wrong.",
        },
      ]);
    }

    setLoading(false);
    setMessage("");
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 h-full">

      <h2 className="text-2xl font-semibold mb-4">
        🤖 Postal AI Assistant
      </h2>

      <div className="border rounded-lg h-80 overflow-y-auto p-4 bg-gray-50">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`mb-4 ${
              msg.sender === "user"
                ? "text-right"
                : "text-left"
            }`}
          >
            <div
              className={`inline-block px-4 py-2 rounded-lg ${
                msg.sender === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white border"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <p className="text-gray-500">
            AI is thinking...
          </p>
        )}

      </div>

      <div className="flex mt-4 gap-3">

        <input
          type="text"
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          placeholder="Ask something..."
          className="flex-1 border rounded-lg px-4 py-2"
        />

        <button
          onClick={handleSend}
          className="bg-blue-600 text-white px-5 rounded-lg hover:bg-blue-700"
        >
          Send
        </button>

      </div>

    </div>
  );
}

export default AIChat;
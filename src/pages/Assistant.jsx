import { useState, useContext } from "react";
import MainLayout from "../layouts/MainLayout";
import { AnalysisContext } from "../context/AnalysisContext";

export default function Assistant() {
  const [messages, setMessages] = useState([
    {
        sender: "ai",
        text: "Hello! Ask me anything about your sprint. ",
    },
  ]);

  const [input, setInput] = useState("");

  const suggestions = [
    "What blockers exist?",
    "Which tasks are delayed?",
    "Summarize sprint risks",
    "What unresolved issues exist?",
  ];

  const sendMessage = async(question) => {
    if(!analysisData) return;
    if(!question.trim()) return;

    const userMessage = {
        sender: "user",
        text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setInput("");

    try {
        const response = await fetch(
            "http://localhost:8080/api/ai/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    question,
                    analysisData,
                }),
            }
        );

        const data = await response.text();

        const aiMessage = {
            sender: "ai",
            text: data,
        };

        setMessages((prev) => [...prev, aiMessage]);
    }
    catch(error) {
        console.log(error);
    }
  };

  const { analysisData } = useContext(AnalysisContext);
  const hasAnalysis = !!analysisData;

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-8">
        AI Sprint Assistant
      </h1>

      {/* Suggested Questions */}
      <div className="flex flex-wrap gap-3 mb-6">
        {suggestions.map((item, index) => (
          <button
            key={index}
            onClick={() => sendMessage(item)}
            className="bg-white border border-gray-300 px-4 py-2 rounded-full hover:bg-gray-100 transition"
          >
            {item}
          </button>
        ))}
      </div>

      {!hasAnalysis && (
        <div className="bg-yellow-100 border border-yellow-300 text-yellow-700 rounded-2xl p-5 mb-6">
            Please analyze a sprint transcript first before using AI Assistant
        </div>
      )}

      {/* Chat Container */}
      <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col h-[600px]">
        
        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`max-w-[75%] p-4 rounded-2xl ${
                message.sender === "user"
                  ? "ml-auto bg-gradient-to-r from-indigo-600 to-blue-500 text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {message.text}
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask SprintSense AI anything..."
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button 
            className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white px-6 rounded-xl shadow-sm hover:shadow-md hover:opacity-95 transition"
            onClick={() => sendMessage(input)}
          >
            Send
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
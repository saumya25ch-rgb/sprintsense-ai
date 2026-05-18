import { useState, useContext, useRef, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { AnalysisContext } from "../context/AnalysisContext";
import { API_ENDPOINTS } from "../services/api";

export default function Assistant() {
    const { analysisData } = useContext(AnalysisContext);
    const hasAnalysis = !!analysisData;

    const [messages, setMessages] = useState([
        {
            sender: "ai",
            text: "Hello! Ask me anything about your sprint.",
        },
    ]);

    const [input, setInput] = useState("");
    const [isThinking, setIsThinking] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isThinking]);

    const suggestions = hasAnalysis
        ? [
            "Summarize the sprint in one sentence",
            "What's the most critical blocker?",
            "What should we prioritize next?",
            "Who is most overloaded?",
        ]
        : [
            "What blockers exist?",
            "Which tasks are delayed?",
            "Summarize sprint risks",
            "What unresolved issues exist?",
        ];

    const sendMessage = async (question) => {
        if (!analysisData) return;
        if (!question.trim()) return;
        if (isThinking) return;

        const userMessage = { sender: "user", text: question };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsThinking(true);

        try {
            const response = await fetch(API_ENDPOINTS.chat, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question, analysisData }),
            });

            if (!response.ok) {
                throw new Error(`Server returned ${response.status}`);
            }

            const data = await response.text();
            setMessages((prev) => [...prev, { sender: "ai", text: data }]);
        } catch (error) {
            console.error(error);
            setMessages((prev) => [
                ...prev,
                { sender: "ai", text: "Sorry, I couldn't reach the server. Please try again." },
            ]);
        } finally {
            setIsThinking(false);
        }
    };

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
                        disabled={!hasAnalysis || isThinking}
                        className="bg-white border border-gray-300 px-4 py-2 rounded-full hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {item}
                    </button>
                ))}
            </div>

            {!hasAnalysis && (
                <div className="bg-yellow-100 border border-yellow-300 text-yellow-700 rounded-2xl p-5 mb-6">
                    Please analyze a sprint transcript first before using AI Assistant.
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

                    {isThinking && (
                        <div className="max-w-[75%] p-4 rounded-2xl bg-gray-100 text-gray-800">
                            <div className="flex gap-1.5 items-center h-2">
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="flex gap-4">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                sendMessage(input);
                            }
                        }}
                        placeholder="Ask SprintSense AI anything..."
                        className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        onClick={() => sendMessage(input)}
                        disabled={!hasAnalysis || isThinking}
                        className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white px-6 rounded-xl shadow-sm hover:shadow-md hover:opacity-95 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Send
                    </button>
                </div>
            </div>
        </MainLayout>
    );
}

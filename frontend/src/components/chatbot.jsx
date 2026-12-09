
import React, { useState } from "react";

const Chatbot = () => {

    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!question.trim()) {
            return;
        }

        const userQuestion = question;

        setMessages((prev) => [
            ...prev,
            { type: "user", text: userQuestion }
        ]);

        setQuestion("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/ai/ask",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        question: userQuestion
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            setMessages((prev) => [
                ...prev,
                { type: "bot", text: data.answer }
            ]);

        } catch (error) {
            setMessages((prev) => [
                ...prev,
                { type: "bot", text: error.message }
            ]);
        }

        setLoading(false);
    };

    return (
        <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-5">

            <h2 className="text-2xl font-bold text-orange-600 mb-4">
                Emergency Fuel AI Chatbot
            </h2>

            <div className="h-80 overflow-y-auto border rounded-lg p-4 mb-4">

                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`mb-3 p-3 rounded-lg ${
                            msg.type === "user"
                                ? "bg-orange-100 text-right ml-10"
                                : "bg-gray-100 text-left mr-10"
                        }`}
                    >
                        <p className="font-semibold">
                            {msg.type === "user" ? "You" : "AI Assistant"}
                        </p>

                        <p className="whitespace-pre-wrap">
                            {msg.text}
                        </p>
                    </div>
                ))}

                {loading && (
                    <p className="text-gray-500">
                        AI is thinking...
                    </p>
                )}

            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">

                <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask your question..."
                    className="flex-1 border rounded-lg p-3"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-orange-600 text-white px-5 py-2 rounded-lg hover:bg-orange-700 disabled:bg-gray-400"
                >
                    Send
                </button>

            </form>

        </div>
    );
};

export default Chatbot;

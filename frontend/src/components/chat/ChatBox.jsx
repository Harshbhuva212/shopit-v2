    import { useState, useRef, useEffect } from "react";
    import axios from "axios";
    import ChatMessage from "./ChatMessage";
    import ChatInput from "./ChatInput";

    function ChatBox() {
    const [messages, setMessages] = useState([]);
    const messagesEndRef = useRef(null);

    // Auto scroll to bottom
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Send message to backend
    const sendMessage = async (text) => {
        if (!text.trim()) return;

        const userMessage = { role: "user", text };
        setMessages((prev) => [...prev, userMessage]);

        try {
        const res = await axios.post("/api/chat", {
            message: text,
        });

        const botMessage = {
            role: "bot",
            text: res.data.reply,
            products: res.data.products,
        };

        setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
        setMessages((prev) => [
            ...prev,
            { role: "bot", text: "Something went wrong!" },
        ]);
        }
    };

    return (
        <div className="fixed bottom-5 right-5 w-80 h-[500px] bg-white shadow-lg rounded-2xl flex flex-col">
        
        {/* Header */}
        <div className="p-3 bg-black text-white rounded-t-2xl">
            AI Assistant 🤖
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
            ))}
            <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <ChatInput onSend={sendMessage} />
        </div>
    );
    }

    export default ChatBox;
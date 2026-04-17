    import { useState } from "react";

    function ChatInput({ onSend }) {
    const [input, setInput] = useState("");

    const handleSend = () => {
        onSend(input);
        setInput("");
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
        handleSend();
        }
    };

    return (
        <div className="p-2 border-t flex gap-2">
        <input
            type="text"
            className="flex-1 border rounded-lg px-3 py-2 text-sm outline-none"
            placeholder="Ask about products..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
        />

        <button
            onClick={handleSend}
            className="bg-black text-white px-4 rounded-lg"
        >
            Send
        </button>
        </div>
    );
    }

    export default ChatInput;
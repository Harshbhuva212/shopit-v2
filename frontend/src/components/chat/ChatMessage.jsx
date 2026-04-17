    function ChatMessage({ message }) {
    const isUser = message.role === "user";

    return (
        <div className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
        
        {/* Message */}
        <div
            className={`px-3 py-2 rounded-xl max-w-[70%] text-sm ${
            isUser ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
        >
            {message.text}
        </div>

        {/* 🛍️ Show Products */}
        {message.products && (
            <div className="mt-2 space-y-2">
            {message.products.map((p) => (
                <div
                key={p._id}
                className="border p-2 rounded-lg bg-white shadow"
                >
                <div className="font-semibold">{p.name}</div>
                <div>₹{p.price}</div>
                <div>⭐ {p.ratings}</div>
                </div>
            ))}
            </div>
        )}
        </div>
    );
    }

    export default ChatMessage;
    import mongoose from "mongoose";

    const chatSchema = new mongoose.Schema({
    userId: String,
    messages: [
        {
        role: String,
        text: String,
        },
    ],
    });

    export default mongoose.model("Chat", chatSchema);
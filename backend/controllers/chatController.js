    import openai from "../config/openai.js";

    export const chatWithAI = async (req, res) => {
    const { message } = req.body;

    const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
        { role: "system", content: "You are an e-commerce assistant." },
        { role: "user", content: message },
        ],
    });

    res.json({
        reply: response.choices[0].message.content,
    });
    };
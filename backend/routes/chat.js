    import express from "express";
    import axios from "axios";
    import Product from "../models/product.js"; 

    const router = express.Router();

    router.post("/", async (req, res) => {
    const { message } = req.body;

    try {
        // 🔍 STEP 1: Find matching products
        const products = await Product.find({
        name: { $regex: message, $options: "i" },
        }).limit(5);

        // 🧾 STEP 2: Format product data
        let productContext = "";

        if (products.length > 0) {
        productContext = products
            .map(
            (p, i) =>
                `${i + 1}. ${p.name} - ₹${p.price} - Rating: ${p.ratings}`
            )
            .join("\n");
        } else {
        productContext = "No matching products found.";
        }

        // 🧠 STEP 3: Send to Ollama
        const response = await axios.post("http://localhost:11434/api/generate", {
        model: "llama3",
        prompt: `
    You are an AI shopping assistant.

    Here are some products:
    ${productContext}

    User question: ${message}

    Give helpful recommendations using the products above.
        `,
        stream: false,
        });

        res.json({
        reply: response.data.response,
        products, // 👈 send products also
        });

    } catch (error) {
        console.log("ERROR:", error.message);

        res.json({
        reply: "⚠️ Something went wrong!",
        });
    }
    });

    export default router;
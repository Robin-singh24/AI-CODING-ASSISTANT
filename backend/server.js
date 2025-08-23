import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import connectDB from "./db.js";
import Message from "./models/Message.js";

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST"],
  credentials: true
}));

app.use(express.json());
app.use(cors());

await connectDB();

app.post("/ask", async (req, res) => {
    const { question, code } = req.body;

    console.log("Incoming question:", question);
    console.log("Incoming code:", code);

    const prompt = code ? `${question}\n\n Here is the code` : question;

    try {
        const response = await fetch("http://localhost:11434/api/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "codellama", //smaller model
                prompt,
                stream: true, //like chatgpt
            }),
        });

        // res.setHeader("Content-Type", "text/plain; cahrset=utf-8")
        //answer variable
        let answer = "";

        //reading line by line
        for await (const chunk of response.body) {
            const lines = chunk.toString().split("\n");

            for (const line of lines) {
                if (!line.trim()) continue;

                //debug log raw stream line
                // console.log("🔹 RAW LINE:", line);

                try {
                    const json = JSON.parse(line);
                    if (json.response) {
                        answer += json.response;
                        // res.write(JSON.stringify({ response: json.response }) + "\n");
                    }
                    if (json.done) {
                        console.log("\n✅ Streaming finished.");
                        console.log("Final Answer:", answer.trim()); // print final once in VSCode
                        const userMessage = new Message({
                            sender: "user",
                            text: question,
                        });
                        const aiMessage = new Message({
                            sender: "assistant",
                            text: answer.trim(),
                        });

                        await userMessage.save();
                        await aiMessage.save();

                        return res.json({ answer: answer.trim() });
                    }
                } catch {
                    console.error(" JSON parse error:", line);
                }
            }
        }
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Something went wrong" });
    }
});


app.get("/messages", async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: 1 }); // oldest → newest
    res.json(messages);
  } catch (err) {
    console.error("Error fetching messages:", err);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

app.get("/", (req,res)=>{
    res.send("Backend is running 🚀");
})

const PORT = 8001;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});


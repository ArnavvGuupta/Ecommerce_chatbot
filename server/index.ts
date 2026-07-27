import express, { Express } from "express";
import { MongoClient } from "mongodb";
import { callAgent } from "./agent";
import cors from "cors";
import "dotenv/config";

const app: Express = express();
app.use(cors());
app.use(express.json());

const client = new MongoClient(process.env.MONGODB_ATLAS_URI as string);

async function startServer() {
    try {
        await client.connect();
        await client.db("admin").command({ ping: 1 });
        console.log("Successfully connected to MongoDB");

        app.get("/", (req, res) => {
            res.send("Langgraph Agent server");
        });

        app.post("/chat", async (req, res) => {
            const initialMessage = req.body.message;
            const threadId = Date.now().toString();
            console.log(initialMessage);
            try {
                const agentResponse = await callAgent(client, initialMessage, threadId);
                res.json({ threadId, response: agentResponse });
            } catch (error) {
                console.error("Error starting conversation", error);
                res.status(500).json({ error: "Error starting conversation" });
            }
        });

        app.post("/chat/:threadId", async (req, res) => {
            const { threadId } = req.params;
            const { message } = req.body;
            try {
                const agentResponse = await callAgent(client, message, threadId);
                res.json({ threadId, response: agentResponse });
            } catch (error) {
                res.status(500).json({ error: "Internal Server Error" });
            }
        });

        const PORT = process.env.PORT || 8000;
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

    } catch (error) {
        console.error("Error connecting to MongoDB", error);
        process.exit(1);
    }
}

startServer();

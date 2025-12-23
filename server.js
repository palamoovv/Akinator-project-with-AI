//import нужно прописывать только в файле котором ты его используешь
import process from "dotenv/config"
import express from "express";
import cors from "cors";
import { CohereClientV2 } from "cohere-ai";

const cohere = new CohereClientV2({
  token: process.env.COHERE_API_KEY,
});

const app = express();
app.use(cors());
app.use(express.json());

//req - запрос request, res - ответ response
app.post("/message", async (req, res) => {
  console.log(req.body);
  const chatHistory = req.body.chatHistory || [];

  const response = await cohere.chat({
    model: "command-a-03-2025",
    messages: chatHistory,
  });

  console.log(response.message);
  res.json({ text: response });
});

app.listen(3000, () => {
  console.log("server is working");
});

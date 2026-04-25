require("dotenv").config();
const Chat = require("./models/Chat");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// ✅ CHAT ROUTE (PUT HERE)
app.post("/chat", async (req, res) => {
  console.log("API HIT"); // debug

  const userMsg = req.body.message;

  let reply = "I don't understand 🤖";

  if (userMsg.toLowerCase().includes("hello")) {
    reply = "Hi there! 👋";
  } else if (userMsg.toLowerCase().includes("job")) {
    reply = "Keep learning MERN + AI 💼";
  }

  const chat = new Chat({
    userMessage: userMsg,
    botReply: reply
  });

  await chat.save();

  res.json({ reply });
});

// ✅ START SERVER AT END
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
const Chat = require("./models/Chat");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://kansaratanvi2909_db_user:3o60nCLN2c8KXRxX@ac-odv5diz-shard-00-00.yns5g0d.mongodb.net:27017,ac-odv5diz-shard-00-01.yns5g0d.mongodb.net:27017,ac-odv5diz-shard-00-02.yns5g0d.mongodb.net:27017/chatbotDB?ssl=true&replicaSet=atlas-evx6c7-shard-0&authSource=admin&retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Connected ✅"))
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
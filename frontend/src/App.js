import { useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const res = await axios.post("http://localhost:5000/chat", {
      message: message
    });

    setChat(prev => [
      ...prev,
      { user: message, bot: res.data.reply }
    ]);

    setMessage("");
  };

  return (
    <div style={styles.app}>
      <div style={styles.header}>ChatGPT Clone 🤖</div>

      <div style={styles.chatBox}>
        {chat.map((c, i) => (
          <div key={i}>
            <div style={styles.userMsg}>
              {c.user}
            </div>

            <div style={styles.botMsg}>
              {c.bot}
            </div>
          </div>
        ))}
      </div>

      <div style={styles.inputArea}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message ChatGPT..."
          style={styles.input}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />

        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  app: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#0d1117",
    color: "white",
    fontFamily: "Arial"
  },

  header: {
    padding: "15px",
    textAlign: "center",
    fontSize: "20px",
    fontWeight: "bold",
    borderBottom: "1px solid #333"
  },

  chatBox: {
    flex: 1,
    overflowY: "auto",
    padding: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  userMsg: {
    alignSelf: "flex-end",
    backgroundColor: "#2f81f7",
    padding: "10px 14px",
    borderRadius: "12px",
    maxWidth: "60%"
  },

  botMsg: {
    alignSelf: "flex-start",
    backgroundColor: "#21262d",
    padding: "10px 14px",
    borderRadius: "12px",
    maxWidth: "60%"
  },

  inputArea: {
    display: "flex",
    padding: "10px",
    borderTop: "1px solid #333",
    backgroundColor: "#161b22"
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #333",
    backgroundColor: "#0d1117",
    color: "white",
    outline: "none"
  },

  button: {
    marginLeft: "10px",
    padding: "10px 15px",
    backgroundColor: "#238636",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default App;
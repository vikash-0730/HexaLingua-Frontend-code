import { useContext, useRef, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiMic,FiSend } from "react-icons/fi";
import styles from "./Chat.module.css";
import { MessageContext } from "./MessageContext";

const Chat = () => {
  const { messagesByTopic, addMessage } = useContext(MessageContext);
  const { query } = useParams();
  const currentTopic = decodeURIComponent(query);

  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const filteredMessages = messagesByTopic[currentTopic] || [];

  const handleSend = () => {
    if (!input.trim()) return;

    addMessage(input, "user", currentTopic);
    setInput("");

    setTimeout(() => {
      addMessage("This is a sample response 🤖", "bot", currentTopic);
    }, 800);
  };

  const handleMicClick = () => {
    alert("Mic clicked! You can integrate speech recognition here.");
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [filteredMessages]);

  return (
    <div className={styles.chatContainer}>
      <div className={styles.messages}>
        {filteredMessages.map((msg, i) => (
          <div
            key={i}
            className={
              msg.sender === "user" ? styles.userMessage : styles.botMessage
            }
          >
            {msg.sender === "bot" && (
              <img
                src="/hexalingua.png"
                alt="bot"
                className={styles.botAvatar}
              />
            )}
            <span className={styles.messageText}>{msg.text}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className={styles.inputContainer}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className={styles.inputBox}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleMicClick} className={styles.micBtn}>
          <FiMic size={20} />
        </button>
        <button onClick={handleSend} className={styles.sendBtn}>
          <FiSend size={20} /> 
        </button>
      </div>
    </div>
  );
};

export default Chat;

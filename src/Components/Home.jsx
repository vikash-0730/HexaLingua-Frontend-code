import { useContext, useState } from "react";
import { FiMic, FiSend } from "react-icons/fi";
import styles from "./Home.module.css";
import { MessageContext } from "./MessageContext";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [message, setMessage] = useState("");
  const { addMessage, addTopic } = useContext(MessageContext);
  const navigate = useNavigate();

  const handleSend = () => {
    if (!message.trim()) return;

    const topic = message; 
    addTopic(topic);     
    addMessage(message, "user", topic); 

    setMessage("");
    navigate(`/chat/${encodeURIComponent(topic)}`); 
  };

  return (
    <div className={styles.home}>
      <div className={styles.upper}>
        <img src="/hexalingua.png" alt="logo" className={styles.home_logo} />
        <p className={styles.logo_name}>HexaLingua</p>
        <p className={styles.para}>ONE CAMPUS, MANY VOICES</p>
      </div>

      <div className={styles.home_footer}>
        <textarea
          className={styles.user_input}
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
        />
        <button className={styles.mic_btn}>
          <FiMic size={20} />
        </button>
        <button className={styles.send_btn} onClick={handleSend}>
          <FiSend size={20} />
        </button>
      </div>
    </div>
  );
};

export default Home;

import { useEffect, useState, useContext, useRef } from "react";
import styles from "./Sidebar.module.css";
import { FiPlus, FiSearch, FiClock } from "react-icons/fi";
import { MessageContext } from "./MessageContext";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const [activeTopic, setActiveTopic] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // 
  const { topics, messagesByTopic } = useContext(MessageContext);
  const location = useLocation();

  const inputRef = useRef(null);

  const handleSearchClick = () => {
    if (!open) {
      setOpen(true);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100); 
    } else {
      inputRef.current?.focus();
    }
  };

  useEffect(() => {
    const saved_value = localStorage.getItem("open");
    if (saved_value === "false") setOpen(false);
  }, []);

  useEffect(() => {
    const savedTopic = localStorage.getItem("activeTopic");
    if (savedTopic) setActiveTopic(savedTopic);
  }, []);

  useEffect(() => {
    const path = decodeURIComponent(location.pathname.replace("/chat/", ""));
    if (path && topics.includes(path)) {
      setActiveTopic(path);
      localStorage.setItem("activeTopic", path);
    }
  }, [location, topics]);

  const toggle = () => {
    setOpen(!open);
    localStorage.setItem("open", !open);
  };


  const filteredTopics = topics.filter((topic) =>
    topic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`${styles.sidebar} ${open ? styles.open : styles.close}`}>
      <div className={styles.left_nav} onClick={toggle}>
        <img src="/hexalingua.png" alt="logo" />
      </div>

      <div className={styles.btns}>
        <Link className={styles.sidebar_btn} to="/">
          <FiPlus className={styles.icon} />
          {open && <span className={styles.btn_text}>New Chat</span>}
        </Link>

        <div className={styles.searchContainer} onClick={handleSearchClick}>
          <FiSearch className={styles.icon} />
          {open && (
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search Chats..."
              ref={inputRef}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          )}
        </div>

        {open && <p className={styles.chats}>Chats</p>}
        <div className={styles.chat_list}>
          {filteredTopics.length === 0
            ? open && <p className={styles.no_chat}>No chats found</p>
            : filteredTopics.map((topic, i) => {
                const topicMessages = messagesByTopic[topic] || [];
                const lastMessage =
                  topicMessages.length > 0
                    ? topicMessages[topicMessages.length - 1].text
                    : topic;

                return (
                  <Link
                    key={i}
                    to={`/chat/${encodeURIComponent(topic)}`}
                    className={`${styles.sidebar_btn} ${
                      activeTopic === topic ? styles.active : ""
                    }`}
                  >
                    {!open && <FiClock className={styles.icon} />}
                    {open &&
                      (lastMessage.length > 20
                        ? lastMessage.slice(0, 10) + "..."
                        : lastMessage)}
                  </Link>
                );
              })}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

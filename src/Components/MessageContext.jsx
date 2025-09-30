import { createContext, useState } from "react";

export const MessageContext = createContext();

export const MessageProvider = ({ children }) => {
  const [topics, setTopics] = useState([]);
  const [messagesByTopic, setMessagesByTopic] = useState({}); 
  const addTopic = (topic) => {
    if (!topics.includes(topic)) {
      setTopics((prev) => [...prev, topic]);
      setMessagesByTopic((prev) => ({ ...prev, [topic]: [] }));
    }
  };


  const addMessage = (text, sender = "user", topic) => {
    if (!topic) return; 
    setMessagesByTopic((prev) => ({
      ...prev,
      [topic]: [...(prev[topic] || []), { text, sender }],
    }));
  };

  return (
    <MessageContext.Provider
      value={{ topics, addTopic, messagesByTopic, addMessage }}
    >
      {children}
    </MessageContext.Provider>
  );
};

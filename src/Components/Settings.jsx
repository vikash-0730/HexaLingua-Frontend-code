import { useState } from "react";
import styles from "./Settings.module.css";

import {
  FiMail,
  FiLock,
  FiArchive,
  FiSpeaker,
  FiGlobe,
  FiHelpCircle,
  FiLogOut,
} from "react-icons/fi";

const Settings = () => {
  const [hapticFeedback, setHapticFeedback] = useState(true);
  const [activeItem, setActiveItem] = useState("");

  const handleClick = (itemName) => {
    setActiveItem(itemName);
  };

  const email = "user@example.com";

  return (
    <div className={styles.settingsContainer}>
      <h2 className={styles.title}>Settings</h2>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Account</p>

        <div
          className={`${styles.item} ${activeItem === "email" ? styles.active : ""}`}
          onClick={() => handleClick("email")}
        >
          <FiMail className={styles.icon} />
          <span>{email}</span>
        </div>

        <div
          className={`${styles.item} ${activeItem === "data" ? styles.active : ""}`}
          onClick={() => handleClick("data")}
        >
          <FiLock className={styles.icon} />
          <span>Data Controls</span>
        </div>

        <div
          className={`${styles.item} ${activeItem === "archived" ? styles.active : ""}`}
          onClick={() => handleClick("archived")}
        >
          <FiArchive className={styles.icon} />
          <span>Archived Chats</span>
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>App</p>

        <div className={styles.item}>
          <span>Haptic Feedback</span>
          <label className={styles.switch}>
            <input
              type="checkbox"
              checked={hapticFeedback}
              onChange={() => setHapticFeedback(!hapticFeedback)}
            />
            <span className={styles.slider}></span>
          </label>
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Speech</p>

        <div
          className={`${styles.item} ${activeItem === "voice" ? styles.active : ""}`}
          onClick={() => handleClick("voice")}
        >
          <FiSpeaker className={styles.icon} />
          <span>Voice</span>
          <span className={styles.rightText}>Breeze</span>
        </div>

        <div
          className={`${styles.item} ${activeItem === "language" ? styles.active : ""}`}
          onClick={() => handleClick("language")}
        >
          <FiGlobe className={styles.icon} />
          <span>Main Language</span>
          <span className={styles.rightText}>Auto-Detect</span>
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>About</p>

        <div
          className={`${styles.item} ${activeItem === "help" ? styles.active : ""}`}
          onClick={() => handleClick("help")}
        >
          <FiHelpCircle className={styles.icon} />
          <span>Help Center</span>
        </div>

        <div
          className={`${styles.item} ${activeItem === "terms" ? styles.active : ""}`}
          onClick={() => handleClick("terms")}
        >
          <span>Terms of Use</span>
        </div>

        <div
          className={`${styles.item} ${activeItem === "privacy" ? styles.active : ""}`}
          onClick={() => handleClick("privacy")}
        >
          <span>Privacy Policy</span>
        </div>

        <div
          className={`${styles.item} ${activeItem === "logout" ? styles.active : ""}`}
          onClick={() => handleClick("logout")}
        >
          <FiLogOut className={styles.icon} />
          <span>Logout</span>
        </div>
      </div>
    </div>
  );
};

export default Settings;

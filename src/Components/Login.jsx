import { useState } from "react";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import styles from "./Login.module.css";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>{isLogin ? "Welcome Back 👋" : "Create Account 🚀"}</h2>
        <p className={styles.subtitle}>
          {isLogin ? "Login to continue your journey" : "Sign up and get started"}
        </p>

        <form className={styles.form}>
          {!isLogin && (
            <input type="text" placeholder="Full Name" className={styles.input} />
          )}

          <input type="email" placeholder="Email Address" className={styles.input} />
          <input type="password" placeholder="Password" className={styles.input} />

          <button type="submit" className={styles.mainBtn}>
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className={styles.orText}>──────── or continue with ────────</p>

        <div className={styles.socialBtns}>
          <button className={`${styles.socialBtn} ${styles.google}`}>
            <FaGoogle size={22} />
          </button>

          <button className={`${styles.socialBtn} ${styles.facebook}`}>
            <FaFacebookF size={22} />
          </button>
        </div>

        <p className={styles.switchText} onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span className={styles.link}>
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;

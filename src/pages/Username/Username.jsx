import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUsername } from "../../hooks/useUsername";
import styles from "./Username.module.css";

export default function Username() {
  const [name, setName] = useState("");
  const { getUsername, setUsername } = useUsername();
  const navigate = useNavigate();

  const current = getUsername();

  useEffect(() => {
    if (current) navigate("/dashboard");
  }, [current, navigate]);

  const handleSubmit = () => {
    if (!name.trim()) return;
    setUsername(name.trim());
    navigate("/dashboard");
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Welcome</h1>
        <p>Enter a username to start</p>

        <input
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="your name"
        />

        <div style={{ marginTop: 12 }}>
          <button className={styles.button} onClick={handleSubmit}>
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

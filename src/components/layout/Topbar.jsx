import { toggleTheme } from "../../utils/theme";
import styles from "./Topbar.module.css";

export default function Topbar({ onToggleSidebar }) {
  return (
    <header className={styles.topbar}>
      <div className={styles.left}> 
        <button
          className={styles.menuButton}
          aria-label="Toggle navigation"
          onClick={onToggleSidebar}
        >
          ☰
        </button>
      </div>

      <div className={styles.right}>
        <button onClick={toggleTheme}>🌗</button>
      </div>
    </header>
  );
}

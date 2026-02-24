import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

export default function Sidebar({ isOpen = false, onClose = () => {} }) {
  return (
    <>
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <div className={styles.topRow}>
          <h2 className={styles.logo}>Notes</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close navigation">✕</button>
        </div>

        <nav className={styles.nav}>
          <NavLink to="/dashboard" onClick={onClose}>Dashboard</NavLink>
          <NavLink to="/notes" onClick={onClose}>Notes</NavLink>
          <NavLink to="/questions" onClick={onClose}>Questions</NavLink>
          <NavLink to="/practice" onClick={onClose}>Practice</NavLink>
        </nav>
      </aside>

      {/* overlay for mobile when sidebar open */}
      {isOpen && <div className={styles.overlay} onClick={onClose} />}
    </>
  );
}

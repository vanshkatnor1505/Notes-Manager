import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUsername } from "../../hooks/useUsername";
import { supabase } from "../../services/supabase";
import { BookOpen, FileText, Edit3, BarChart2, Plus } from "lucide-react";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const { getUsername } = useUsername();
  const navigate = useNavigate();
  const username = getUsername();

  const [counts, setCounts] = useState({ notes: 0, questions: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!username) navigate("/");
  }, [navigate, username]);

  useEffect(() => {
    async function fetchCounts() {
      try {
        setLoading(true);
        const { count: notesCount } = await supabase
          .from("notes")
          .select("id", { head: true, count: "exact" });

        const { count: questionsCount } = await supabase
          .from("questions")
          .select("id", { head: true, count: "exact" });

        setCounts({
          notes: notesCount || 0,
          questions: questionsCount || 0,
        });
      } catch (err) {
        console.error("Failed to fetch counts:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchCounts();
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroLeft}>
          <h1 className={styles.title}>Notes Manager</h1>
          <p className={styles.welcome}>Welcome{username ? `, ${username}` : ""} 👋</p>
          <p className={styles.subtitle}>
            Organize your notes and practice questions in one beautiful place.
            Quick access to your study materials and progress.
          </p>

          <div className={styles.ctas}>
            <button className={styles.primary} onClick={() => navigate("/notes")}>
              <Plus size={16} style={{ marginRight: 8 }} /> New Note
            </button>
            <button className={styles.ghost} onClick={() => navigate("/practice")}>Practice</button>
            <button className={styles.ghost} onClick={() => navigate("/questions")}>Questions</button>
          </div>
        </div>

        <div className={styles.heroRight}>
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <div className={styles.statIcon}><BookOpen size={20} /></div>
              <div>
                <div className={styles.statValue}>{loading ? "—" : counts.notes}</div>
                <div className={styles.statLabel}>Notes</div>
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statIcon}><FileText size={20} /></div>
              <div>
                <div className={styles.statValue}>{loading ? "—" : counts.questions}</div>
                <div className={styles.statLabel}>Questions</div>
              </div>
            </div>

            
          </div>
        </div>
      </header>

      <section className={styles.grid}>
        <div className={styles.card} onClick={() => navigate("/notes")}>
          <div className={styles.cardInner}>
            <div className={styles.cardTitle}>📘 Your Notes</div>
            <div className={styles.cardText}>View and manage your notes</div>
          </div>
        </div>

        <div className={styles.card} onClick={() => navigate("/questions")}>
          <div className={styles.cardInner}>
            <div className={styles.cardTitle}>❓ Questions</div>
            <div className={styles.cardText}>Practice and review questions</div>
          </div>
        </div>

        <div className={styles.card} onClick={() => navigate("/practice")}>
          <div className={styles.cardInner}>
            <div className={styles.cardTitle}>📝 Practice</div>
            <div className={styles.cardText}>Search and practice across content</div>
          </div>
        </div>

        <div className={styles.card} onClick={() => {}}>
          <div className={styles.cardInner}>
            <div className={styles.cardTitle}>📊 Analytics</div>
            <div className={styles.cardText}>View your study progress</div>
          </div>
        </div>
      </section>
    </div>
  );
}

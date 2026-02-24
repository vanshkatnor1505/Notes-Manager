import { useState } from "react";
import { supabase } from "../../services/supabase";
import styles from "./AddQuestionModal.module.css";

export default function AddQuestionModal({ onClose, onAdded }) {
  const [form, setForm] = useState({
    question: "",
    answer: "",
    topic: "",
    chapter: "",
    keywords: "", // ✅ plural, matches DB
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    // ✅ string → array conversion
    const keywordsArray = (form.keywords || "")
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);

    setLoading(true);
    setError("");

    const { error } = await supabase.from("questions").insert([
      {
        question: form.question,
        answer: form.answer,
        topic: form.topic,
        chapter: form.chapter,
        keywords: keywordsArray, // ✅ matches DB column
      },
    ]);

    if (error) {
      console.error(error);
      setError(error.message || "Failed to add question.");
      setLoading(false);
      return;
    }

    onAdded();
    onClose();
    setLoading(false);
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h2>Add Question</h2>
          <button onClick={onClose}>✕</button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <textarea
            placeholder="Question"
            value={form.question}
            onChange={(e) =>
              setForm({ ...form, question: e.target.value })
            }
            required
          />

          <textarea
            placeholder="Answer"
            value={form.answer}
            onChange={(e) =>
              setForm({ ...form, answer: e.target.value })
            }
            required
          />

          <input
            placeholder="Topic"
            value={form.topic}
            onChange={(e) =>
              setForm({ ...form, topic: e.target.value })
            }
            required
          />

          <input
            placeholder="Chapter"
            value={form.chapter}
            onChange={(e) =>
              setForm({ ...form, chapter: e.target.value })
            }
            required
          />

          <input
            placeholder="Keywords (comma separated)"
            value={form.keywords}
            onChange={(e) =>
              setForm({ ...form, keywords: e.target.value })
            }
          />

          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.actions}>
            <button type="button" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className={styles.primary} disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

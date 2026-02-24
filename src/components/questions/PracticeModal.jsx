import { useEffect, useState } from "react";
import styles from "./PracticeModal.module.css";

export default function PracticeModal({ questions, onClose }) {
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const current = questions[index];

  function next() {
    setShowAnswer(false);
    setIndex((i) => Math.min(i + 1, questions.length - 1));
  }

  function prev() {
    setShowAnswer(false);
    setIndex((i) => Math.max(i - 1, 0));
  }

  useEffect(() => {
    function handleKey(e) {
      if (e.code === "Space") {
        e.preventDefault();
        setShowAnswer((s) => !s);
      }

      if (e.code === "ArrowRight") setIndex((i) => Math.min(i + 1, questions.length - 1));
      if (e.code === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
      if (e.code === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, questions.length]);

  if (!current) {
    return (
      <div className={styles.overlay}>
        <div className={styles.modal}>
          <p>No questions match your filters.</p>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.close} onClick={onClose}>
          ✕
        </button>

        <small>
          {index + 1} / {questions.length}
        </small>

        <p className={styles.question}>{current.question}</p>

        {showAnswer ? (
          <div className={styles.answer}>{current.answer}</div>
        ) : (
          <button
            className={styles.show}
            onClick={() => setShowAnswer(true)}
          >
            View Answer (Space)
          </button>
        )}

        <div className={styles.nav}>
          <button onClick={prev} disabled={index === 0}>
            ← Prev
          </button>
          <button
            onClick={next}
            disabled={index === questions.length - 1}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import styles from "./PracticeSetupModal.module.css";

export default function PracticeSetupModal({
  questions,
  onStart,
  onClose,
}) {
  const [chapter, setChapter] = useState("");
  const [topic, setTopic] = useState("");
  const [keyword, setKeyword] = useState("");

  function startPractice() {
    let filtered = questions;

    if (chapter) {
      filtered = filtered.filter(
        (q) =>
          q.chapter &&
          q.chapter.toLowerCase().includes(chapter.toLowerCase())
      );
    }

    if (topic) {
      filtered = filtered.filter(
        (q) =>
          q.topic &&
          q.topic.toLowerCase().includes(topic.toLowerCase())
      );
    }

    if (keyword) {
      filtered = filtered.filter((q) =>
        q.keywords?.some((k) =>
          k.toLowerCase().includes(keyword.toLowerCase())
        )
      );
    }

    onStart(filtered);
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Practice Setup</h3>

        <input
          placeholder="Filter by chapter"
          value={chapter}
          onChange={(e) => setChapter(e.target.value)}
        />

        <input
          placeholder="Filter by topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        <input
          placeholder="Filter by keyword"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <div className={styles.actions}>
          <button onClick={onClose}>Cancel</button>
          <button onClick={startPractice}>Start Practice</button>
        </div>
      </div>
    </div>
  );
}

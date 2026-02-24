import { useEffect, useState } from "react";
import { supabase } from "../../services/supabase";
import AddQuestionModal from "../../components/questions/AddQuestionModal";
import styles from "./Questions.module.css";

export default function Questions() {
  const [openAdd, setOpenAdd] = useState(false);

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [error, setError] = useState("");

  /* ---------------- FETCH QUESTIONS ---------------- */
  async function fetchQuestions() {
    const { data, error } = await supabase
      .from("questions")
      .select("*")
      .order("created_at", { ascending: true });

    if (!error) {
      setQuestions(data || []);
    }
  }

  useEffect(() => {
    // defer call to avoid synchronous setState inside effect
    const t = setTimeout(() => fetchQuestions(), 0);
    return () => clearTimeout(t);
  }, []);

  /* ---------------- NAVIGATION ---------------- */
  function nextQuestion() {
    setShowAnswer(false);
    setCurrentIndex((i) => Math.min(i + 1, questions.length - 1));
  }

  function prevQuestion() {
    setShowAnswer(false);
    setCurrentIndex((i) => Math.max(i - 1, 0));
  }

  /* ---------------- DELETE QUESTION ---------------- */
  async function deleteQuestion() {
    const q = questions[currentIndex];
    if (!q) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this question?"
    );
    if (!confirmDelete) return;

    const { error } = await supabase
      .from("questions")
      .delete()
      .eq("id", q.id);

    if (error) {
      console.error(error);
      setError("Failed to delete question.");
      return;
    }

    const updated = questions.filter((_, i) => i !== currentIndex);
    setQuestions(updated);

    setCurrentIndex((prev) =>
      prev >= updated.length ? Math.max(updated.length - 1, 0) : prev
    );

    setShowAnswer(false);
    setError("");
  }

  /* ---------------- UI ---------------- */
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.title}>Questions</div>
        <div>
          <button className={styles.addBtn} onClick={() => setOpenAdd(true)}>
            + Add Question
          </button>
        </div>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {/* Practice Mode */}
      <div className={styles.practice}>
        {questions.length === 0 ? (
          <p>No questions available</p>
        ) : (
          <>
            <div className={styles.meta}>
              <span>
                Question {currentIndex + 1} / {questions.length}
              </span>
              <span>
                {questions[currentIndex].topic} •{" "}
                {questions[currentIndex].chapter}
              </span>
            </div>

            <div className={styles.question}>
              {questions[currentIndex].question}
            </div>

            {showAnswer && (
              <div className={styles.answer}>
                {questions[currentIndex].answer}
              </div>
            )}

            <div className={styles.actions}>
              {!showAnswer && (
                <button onClick={() => setShowAnswer(true)}>
                  View Answer
                </button>
              )}

              {showAnswer && (
                <button onClick={() => setShowAnswer(false)}>
                  Hide Answer
                </button>
              )}

              <button onClick={prevQuestion} disabled={currentIndex === 0}>
                Previous
              </button>

              <button
                onClick={nextQuestion}
                disabled={currentIndex === questions.length - 1}
              >
                Next
              </button>

              <button
                className={styles.deleteBtn}
                onClick={deleteQuestion}
              >
                Delete
              </button>
            </div>
          </>
        )}
      </div>

      {/* Add Question Modal */}
      {openAdd && (
        <AddQuestionModal
          onClose={() => setOpenAdd(false)}
          onAdded={fetchQuestions}
        />
      )}
    </div>
  );
}

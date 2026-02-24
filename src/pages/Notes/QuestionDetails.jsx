import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";
import styles from "./QuestionDetails.module.css";

export default function QuestionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState(null);

  useEffect(() => {
    async function fetchQuestion() {
      const { data } = await supabase
        .from("questions")
        .select("*")
        .eq("id", id)
        .single();

      setQuestion(data);
    }

    fetchQuestion();
  }, [id]);

  if (!question) return <p>Loading...</p>;

  return (
    <div className={styles.container}>
      <button
        className={styles.backBtn}
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className={styles.card}>
        <p className={styles.question}>{question.question}</p>
        <p className={styles.answer}>
          Answer: {question.answer}
        </p>
      </div>
    </div>
  );
}

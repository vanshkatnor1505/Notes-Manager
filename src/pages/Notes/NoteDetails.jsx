import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";
import styles from "./NoteDetails.module.css";

export default function NoteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);

  useEffect(() => {
    async function fetchNote() {
      const { data } = await supabase
        .from("notes")
        .select("*")
        .eq("id", id)
        .single();

      setNote(data);
    }

    fetchNote();
  }, [id]);

  if (!note) return <p>Loading...</p>;

  return (
    <div className={styles.container}>
      <button
        className={styles.backBtn}
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className={styles.card}>
        <h2 className={styles.title}>{note.topic}</h2>
        <p className={styles.content}>{note.content}</p>
      </div>
    </div>
  );
}

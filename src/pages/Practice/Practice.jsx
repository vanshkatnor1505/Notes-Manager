import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";
import NotePreviewModal from "../../components/notes/NotePreviewModal";
import { deleteNote as deleteNoteService } from "../../services/notes.service";
import styles from "./Practice.module.css";

export default function Practice() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("notes");

  const [allNotes, setAllNotes] = useState([]);
  const [allQuestions, setAllQuestions] = useState([]);
  const [allMcqs, setAllMcqs] = useState([]);

  const [notes, setNotes] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [mcqs, setMcqs] = useState([]);
  const [previewNote, setPreviewNote] = useState(null);

  

  const navigate = useNavigate();

  function handleKeyNavigate(e, fn) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  }

  /* -------- Load Everything Once -------- */
  useEffect(() => {
    async function loadAll() {
      const { data: notesData } = await supabase.from("notes").select("*");
      const { data: questionsData } = await supabase.from("questions").select("*");
      const { data: mcqsData } = await supabase.from("mcqs").select("*");

      setAllNotes(notesData || []);
      setAllQuestions(questionsData || []);
      setAllMcqs(mcqsData || []);
    }

    loadAll();
  }, []);

  /* -------- Search -------- */
  useEffect(() => {
    if (!query.trim()) {
      // defer state update to avoid synchronous setState within effect
      const t = setTimeout(() => {
        setNotes([]);
        setQuestions([]);
        setMcqs([]);
      }, 0);
      return () => clearTimeout(t);
    }

    const search = query.toLowerCase();

    function match(item) {
      const topic = item.topic?.toLowerCase() || "";
      const chapter = item.chapter?.toLowerCase() || "";
      const content = item.content?.toLowerCase() || "";
      const question = item.question?.toLowerCase() || "";

      // keywords handling (array OR string)
      let keywordsMatch = false;

      if (Array.isArray(item.keywords)) {
        keywordsMatch = item.keywords.some((k) =>
          k.toLowerCase().includes(search)
        );
      } else if (typeof item.keywords === "string") {
        keywordsMatch = item.keywords.toLowerCase().includes(search);
      }

      return (
        topic.includes(search) ||
        chapter.includes(search) ||
        content.includes(search) ||
        question.includes(search) ||
        keywordsMatch
      );
    }

    const notesFiltered = allNotes.filter(match);
    const questionsFiltered = allQuestions.filter(match);
    const mcqsFiltered = allMcqs.filter(match);

    const t = setTimeout(() => {
      setNotes(notesFiltered);
      setQuestions(questionsFiltered);
      setMcqs(mcqsFiltered);
    }, 0);
    return () => clearTimeout(t);

  }, [query, allNotes, allQuestions, allMcqs]);

  function highlight(text = "") {
    if (!query) return text;

    const safe = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const regex = new RegExp(`(${query})`, "gi");
    return safe.replace(regex, "<mark>$1</mark>");
  }

  function startMCQGame(topic) {
    navigate("/mcq", { state: { topic } });
  }

  return (
    <div className={styles.container}>
      <h1>Practice</h1>

      <input
        className={styles.search}
        placeholder="Search keyword, chapter, or subject..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className={styles.tabs}>
        <button
          className={activeTab === "notes" ? styles.active : ""}
          onClick={() => setActiveTab("notes")}
        >
          Notes ({notes.length})
        </button>

        <button
          className={activeTab === "questions" ? styles.active : ""}
          onClick={() => setActiveTab("questions")}
        >
          Questions ({questions.length})
        </button>

      </div>

      {/* NOTES */}
      {activeTab === "notes" &&
        notes.map((note) => (
          <div
            key={note.id}
            className={styles.card}
            role="button"
            tabIndex={0}
            onClick={() => setPreviewNote(note)}
            onKeyDown={(e) => handleKeyNavigate(e, () => setPreviewNote(note))}
          >
            <h3 dangerouslySetInnerHTML={{ __html: highlight(note.topic) }} />
            <p dangerouslySetInnerHTML={{ __html: highlight(note.content) }} />
            <div className={styles.cardActions}>
              <button onClick={() => setPreviewNote(note)} className={styles.openBtn}>Open</button>
            </div>
          </div>
        ))}

      {/* QUESTIONS */}
      {activeTab === "questions" &&
        questions.map((q) => (
          <div
            key={q.id}
            className={styles.card}
            role="button"
            tabIndex={0}
            onClick={() => navigate(`/questions/${q.id}`)}
            onKeyDown={(e) => handleKeyNavigate(e, () => navigate(`/questions/${q.id}`))}
            style={{ cursor: "pointer" }}
          >
            <p dangerouslySetInnerHTML={{ __html: highlight(q.question) }} />
            <small>Answer: {q.answer}</small>
          </div>
        ))}

      {/* MCQS */}
      {activeTab === "mcqs" &&
        mcqs.map((m) => (
          <div key={m.id} className={styles.card}>
            <p dangerouslySetInnerHTML={{ __html: highlight(m.question) }} />
            <small>Answer: {m.answer}</small>
            <button
              className={styles.playBtn}
              onClick={() => startMCQGame(m.topic)}
            >
              Play Game on This Topic
            </button>
          </div>
        ))}
      {/* Note preview modal */}
      {previewNote && (
        <NotePreviewModal
          note={previewNote}
          onClose={() => setPreviewNote(null)}
          onDelete={async (note) => {
            try {
              await deleteNoteService(note);
            } catch (err) {
              console.error("Failed to delete note:", err);
            }
            setAllNotes((prev) => prev.filter((n) => n.id !== note.id));
            setNotes((prev) => prev.filter((n) => n.id !== note.id));
            setPreviewNote(null);
          }}
        />
      )}
    </div>
  );
}

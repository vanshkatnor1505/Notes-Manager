import { useState } from "react";
import { supabase } from "../../services/supabase";
import { useUsername } from "../../hooks/useUsername";
import styles from "./AddNoteModal.module.css";

export default function AddNoteModal({ onClose, onAdded }) {
  const { getUsername } = useUsername();
  const username = getUsername();

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [tags, setTags] = useState("");
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleFileChange(e) {
    const selected = e.target.files[0];
    if (!selected) return;

    if (selected.type.startsWith("video")) {
      setError("Videos are not supported.");
      return;
    }

    setError("");
    setFile(selected);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !file) {
      setError("Title and file are required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // 🔹 Safe file path
      const safeUsername = username.replace(/\s+/g, "_");
      const filePath = `${safeUsername}/${Date.now()}_${file.name}`;

      // 1️⃣ Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("notes-files")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 2️⃣ Get public URL
      const { data: urlData } = supabase.storage
        .from("notes-files")
        .getPublicUrl(filePath);

      const fileUrl = urlData.publicUrl;

      // 3️⃣ Insert note metadata into DB
      const { error: dbError } = await supabase.from("notes").insert({
        username,
        title,
        subject,
        topic,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        file_url: fileUrl,
        file_type: file.type,
      });

      if (dbError) throw dbError;

      onAdded?.();
      onClose();
    } catch (err) {
      console.error("UPLOAD ERROR 👉", err);
      setError(err.message || "Failed to upload note.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={styles.header}>
          <h3>Add Note</h3>
          <button onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <input
            placeholder="Topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <input
            placeholder="Tags (comma separated)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />

          <label className={styles.fileInput}>
            Select file *
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.ppt,.pptx,.doc,.docx"
              hidden
              onChange={handleFileChange}
            />
          </label>

          {file && (
            <p className={styles.fileName}>{file.name}</p>
          )}

          {error && (
            <p className={styles.error}>{error}</p>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              onClick={onClose}
              className={styles.cancel}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.save}
              disabled={loading}
            >
              {loading ? "Uploading..." : "Add Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

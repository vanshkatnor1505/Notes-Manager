import { supabase } from "./supabase";

export async function getNotes(username) {
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .eq("username", username)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function deleteNote(note) {
  const path = note.file_url.split("/").slice(-2).join("/");

  await supabase.storage.from("notes").remove([path]);

  await supabase.from("notes").delete().eq("id", note.id);
}

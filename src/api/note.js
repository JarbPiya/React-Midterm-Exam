import { api } from "./client";

export async function getNotes() {
  const res = await api.get("/notes");
  return res.data;
}

export async function deleteNote(id) {
  await api.delete(`/notes/${id}/delete`);
}

import NoteForm from "../components/NoteForm";
import NoteListPage from "./NoteListPage";

export default function EditNotePage() {
  return (
    <div>
      <h1>Edit note</h1>
      <p>Update fields for this note.</p>
      <NoteForm />
    </div>
  );
}

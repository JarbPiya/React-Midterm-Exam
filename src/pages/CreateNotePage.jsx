import NoteForm from "../components/NoteForm";

export default function CreateNotePage() {
  return (
    <div>
      <h1>New note</h1>
      <p>Fill in the required fields for this note.</p>
      <NoteForm />
    </div>
  );
}

import { useNotes } from "../hook/useNote";
import NoteItem from "./NoteItem";

export default function NoteList() {
  const { data: notes, isLoading, isError } = useNotes();
  if (isLoading)
    return <p className="text-center text-green-500">Loading ...</p>;
  if (isError)
    return <p className="text-center text-red-500">Something went wrong</p>;

  console.log("notes", notes);
  const note = notes.data.items;
  console.log("note", note);
  return (
    <ul className="flex flex-col gap-2">
      {note.map((n) => {
        console.log("n", n);
        return <NoteItem key={n.id} {...n} />;
      })}
    </ul>
  );
}

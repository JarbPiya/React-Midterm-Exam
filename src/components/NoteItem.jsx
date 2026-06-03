import { Link } from "react-router";
import { useDeleteNote } from "../hook/useNote";

export default function NoteItem({ id, title, content, updatedAt }) {
  const deleteNote = useDeleteNote();
  return (
    <li className="items-center border rounded-lg px-4 py-2.5 w-90">
      <div className="flex justify-between">
        <div>📝 NOTE</div>
        <div>
          <div className="flex gap-3">
            <Link
              to={`/notes/${id}/edit`}
              className="text-blue-400 hover:text-blue-600"
            >
              Edit
            </Link>
            <button
              disabled={deleteNote.isPending}
              onClick={() => deleteNote.mutate(id)}
              className="text-red-400 hover:text-red-500"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
      <div>
        <h1>{title}</h1>
        <h2>{content}</h2>
        <p>{updatedAt}</p>
      </div>
    </li>
  );
}

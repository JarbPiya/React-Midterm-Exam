import { Link } from "react-router";
import NoteList from "../components/NoteList";
import CreateNotePage from "./CreateNotePage";

export default function NoteListPage() {
  return (
    <div>
      <div className="bg-blue-950 flex justify-between items-center px-4 py-2.5">
        <div>
          <h2 className="text-white">Writing workspace</h2>
          <h1 className="text-white">Capture ideas. Keep the details close.</h1>
          <p className="text-white">
            A focused notes shelf for quick thoughts and longer references.
          </p>
        </div>
        <div className="border bg-green-500">📝</div>
      </div>
      <div className=" flex justify-between items-center px-4 py-2.5">
        <div>
          <h2>Token CRUD example</h2>
          <h1>Notes</h1>
          <p>Search, create, update, and delete notes.</p>
        </div>
        <Link
          className="items-center border rounded-lg px-4 py-2.5"
          to={`/notes/new`}
        >
          + Create Note
        </Link>
      </div>
      <div>
        <NoteList />
      </div>
    </div>
  );
}

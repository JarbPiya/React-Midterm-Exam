import { createBrowserRouter } from "react-router";
import CreateNotePage from "../pages/CreateNotePage";
import EditNotePage from "../pages/EditNotePage";
import DeleteNotePage from "../pages/DeleteNotePage";
import NoteList from "../components/NoteList";
import NoteListPage from "../pages/NoteListPage";

export const router = createBrowserRouter([
  { path: "/", element: <NoteListPage /> },
  { path: "/notes", element: <NoteListPage /> },
  { path: "/notes/new", element: <CreateNotePage /> },
  { path: "/notes/:noteId/edit", element: <EditNotePage /> },
  { path: "/notes/:noteId/delete", element: <DeleteNotePage /> },
]);

import { useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext";
import NoteCard from "./NoteCard";

const NotesList = () => {
  const { notes, updateNote } = useContext(NotesContext);
  const [search, setSearch] = useState("");

  const filteredNotes = notes
    .filter((n) => !n.archived && !n.trashed)
    .filter(
      (n) =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.description.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.pinned - a.pinned);

  return (
    <>
      <input
        className="w-full mb-6 p-2 border rounded focus:outline-none focus:ring"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filteredNotes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onUpdate={(action) => {
              if (action === "pinned") {
                updateNote(note.id, { pinned: !note.pinned });
              }
              if (action === "archived") {
                updateNote(note.id, { archived: !note.archived });
              }
              if (action === "trashed") {
                updateNote(note.id, { trashed: true });
              }
            }}
          />
        ))}
      </div>
    </>
  );
};

export default NotesList;

import { useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext";

const NoteForm = () => {
  const { addNote } = useContext(NotesContext);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tags, setTags] = useState("");

  const handleAddNote = () => {
    if (!title || !desc) return;

    addNote({
      id: Date.now(),
      title,
      description: desc,
      tags: tags.split(",").map(t => t.trim()).filter(Boolean),
      pinned: false,
      archived: false,
      trashed: false,
      createdAt: new Date().toISOString(),
    });

    setTitle("");
    setDesc("");
    setTags("");
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow mb-6">
      <input
        className="w-full mb-3 p-2 border rounded focus:outline-none focus:ring"
        placeholder="Title"
        value={title}
        required
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        className="w-full mb-3 p-2 border rounded focus:outline-none focus:ring"
        placeholder="Description"
        value={desc}
        required
        onChange={e => setDesc(e.target.value)}
      />

      <input
        className="w-full mb-3 p-2 border rounded focus:outline-none focus:ring"
        placeholder="Tags (work, personal)"
        value={tags}
        required
        onChange={e => setTags(e.target.value)}
      />

      <button
        onClick={handleAddNote}
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
      >
        Add Note
      </button>
    </div>
  );
};

export default NoteForm;

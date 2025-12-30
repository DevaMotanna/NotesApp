import { createContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const NotesContext = createContext(null);

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useLocalStorage("notes", []);

  // ➕ Add note
  const addNote = (note) => {
    setNotes(prev => [...prev, note]);
  };

  // ✏️ Update note
  const updateNote = (id, updates) => {
    setNotes(prev =>
      prev.map(note =>
        note.id === id ? { ...note, ...updates } : note
      )
    );
  };

  // 🗑️ Move to trash
  const trashNote = (id) => {
    updateNote(id, { trashed: true });
  };

  // ♻️ Restore note
  const restoreNote = (id) => {
    updateNote(id, { trashed: false, archived: false });
  };

  // ❌ Delete permanently
  const deleteNote = (id) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  };

  return (
    <NotesContext.Provider
      value={{
        notes,
        addNote,
        updateNote,
        trashNote,
        restoreNote,
        deleteNote,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};

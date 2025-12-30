const Trash = ({ notes, setNotes }) => {
  const restoreNote = (id) => {
    setNotes(prev =>
      prev.map(note =>
        note.id === id ? { ...note, trashed: false } : note
      )
    );
  };

  const deletePermanently = (id) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  };

  return (
    <>
      {notes
        .filter(note => note.trashed)
        .map(note => (
          <div key={note.id}>
            <button onClick={() => restoreNote(note.id)}>
              Restore
            </button>
            <button onClick={() => deletePermanently(note.id)}>
              Delete Permanently
            </button>
          </div>
        ))}
    </>
  );
};

export default Trash;

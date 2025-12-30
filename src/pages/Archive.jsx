const Archive = ({ notes, setNotes }) => {
  const restoreNote = (id) => {
    setNotes(prev =>
      prev.map(note =>
        note.id === id ? { ...note, archived: false } : note
      )
    );
  };

  return (
    <>
      {notes
        .filter(note => note.archived && !note.trashed)
        .map(note => (
          <button
            key={note.id}
            onClick={() => restoreNote(note.id)}
          >
            Restore {note.title}
          </button>
        ))}
    </>
  );
};

export default Archive;

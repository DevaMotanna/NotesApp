import { NotesProvider } from "./context/NotesContext";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";

function App() {
  return (
    <NotesProvider>
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold text-center mb-6">
          📝 Notes App
        </h1>
        <div className="max-w-5xl mx-auto">
          <NoteForm />
          <NotesList />
        </div>
      </div>
    </NotesProvider>
  );
}

export default App;

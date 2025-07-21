import { useCallback, useContext, useEffect, useState } from "react";
import AddNoteModal from "./add-note-modal";
import { BASE_URL } from "../../login/login";
import Note from "./note";
import { AuthContext } from "../../../context/auth/auth-context";

interface Notes {
  id: string;
  title: string;
  content: string;
}

const NotesList = () => {
  const [isAddNoteModalOpen, setAddNoteModalOpen] = useState(false);
  const authContext = useContext(AuthContext);

  // Use getToken() method instead of auth directly
  const token = authContext?.getToken();

  const [notes, setNotes] = useState<Notes[]>([]);

  const fetchNotes = useCallback(async () => {
    if (!token) {
      console.log("No token available");
      return;
    }

    try {
      console.log("Fetching notes with token:", token);
      const response = await fetch(`${BASE_URL}/notes`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch notes: ${response.status}`);
      }

      const result = await response.json();
      console.log("Fetch response:", result);

      const notesData = result.data || result;
      setNotes(Array.isArray(notesData) ? notesData : []);
    } catch (error) {
      console.error("Error fetching notes:", error);
      setNotes([]);
    }
  }, [token]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleModalClose = () => {
    setAddNoteModalOpen(false);
    fetchNotes();
  };

  return (
    <>
      {isAddNoteModalOpen && <AddNoteModal onClose={handleModalClose} isOpen={isAddNoteModalOpen} />}
      <div className="w-full px-6 py-24 max-w-[90rem] mx-auto">
        <div className="w-full flex justify-between gap-6 items-center">
          <h1 className="text-sm font-medium text-nowrap">Total notes: {notes.length}</h1>
          <input type="text" placeholder="Search notes..." className="w-64" />
        </div>
        <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-8 mt-8">
          <button
            onClick={() => setAddNoteModalOpen(true)}
            className="w-full p-6 border-2 border-dashed flex cursor-pointer hover:bg-zinc-100 transition-all duration-200 justify-center items-center border-zinc-300 rounded-xl"
          >
            Add a new note
          </button>
          {notes.length === 0 ? (
            <div className="col-span-2 md:col-span-3 text-center text-sm text-zinc-500">
              No notes available. Click "Add a new note" to create one.
            </div>
          ) : (
            notes
              .slice()
              .reverse()
              .map((note) => <Note note={note} key={note.id} />)
          )}
        </div>
      </div>
    </>
  );
};

export default NotesList;

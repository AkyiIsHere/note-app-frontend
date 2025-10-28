import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  createNote,
  deleteNoteByID,
  getNotes,
  updateNoteByID,
} from "@/api/notes";
import NoteForm from "@/components/NoteForm";
import NoteCard from "@/components/NoteCard";
import type { Note, NoteFormData } from "@/types/index";

const NotesDashboard: React.FC = () => {
  const navigate = useNavigate();

  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotes = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await getNotes();
        console.log("get notes: ", res);
        const notes = res?.data.data;
        if (!notes) {
          console.warn("Bank datas are missing or undefined");
          return;
        }
        setNotes(notes);
      } catch (error) {
        console.log("Error fetching res: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    navigate("/login", { replace: true });
  };

  const handleAddNote = async (newNote: NoteFormData) => {
    try {
      const res = await createNote(newNote);
      console.log("add note: ", res);
      const newdata: Note[] = [res?.data, ...notes];
      setNotes(newdata);
    } catch (err) {
      console.log("Error creating note: ", err);
    }
  };
  const handleEditNote = async (noteId: string, updatedNote: NoteFormData) => {
    try {
      const res = await updateNoteByID(noteId, updatedNote);
      console.log("update notes: ", res);

      setNotes((prevNotes) => {
        return prevNotes.map((note) => {
          if (note._id === noteId) {
            return {
              ...note,
              title: updatedNote.title,
              content: updatedNote.content,
            };
          }
          return note;
        });
      });
    } catch (err) {
      console.log("Error updating note: ", err);
    }
  };
  const handleDeleteNote = async (noteId: string) => {
    try {
      const res = await deleteNoteByID(noteId);
      console.log(res);
      setNotes((prevNotes) => {
        return prevNotes.filter((note) => note._id !== noteId);
      });
    } catch (err) {
      console.log("Error deleting note: ", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
        <h1 className="text-4xl font-extrabold text-blue-700">My Notes</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition duration-150"
        >
          Logout
        </button>
      </header>

      {error && (
        <p className="text-red-500 bg-red-100 p-3 rounded-md mb-4">{error}</p>
      )}

      {loading ? (
        <p className="text-center text-gray-500 text-lg">Loading notes...</p>
      ) : (
        <main>
          <NoteForm onNoteSubmit={handleAddNote} />

          <h2 className="text-2xl font-bold text-gray-700 mt-8 mb-4">
            Your Notes ({notes.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.length === 0 ? (
              <p className="col-span-full text-center text-gray-500 italic">
                You don't have any notes yet. Add one above!
              </p>
            ) : (
              notes.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  onEdit={handleEditNote}
                  onDelete={handleDeleteNote}
                />
              ))
            )}
          </div>
        </main>
      )}
    </div>
  );
};

export default NotesDashboard;

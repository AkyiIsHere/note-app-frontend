import React, { useState } from 'react';
import type { Note, NoteFormData } from '@/types';
import NoteForm from './NoteForm'; 

interface NoteCardProps {
  note: Note;
  onEdit: (id: string, updatedData: NoteFormData) => void;
  onDelete: (id: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleEditSubmit = (updatedData: NoteFormData) => {
    onEdit(note._id, updatedData);
    setIsEditing(false); 
  };

  // Helper function to format the date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isEditing) {
    // Render the NoteForm component for editing
    return (
      <div className="bg-white rounded-lg shadow-2xl overflow-hidden transform transition duration-300 hover:scale-[1.02]">
        <NoteForm
          // Pass the current note data to pre-fill the form
          initialData={{ title: note.title, content: note.content }}
          onNoteSubmit={handleEditSubmit}
          onCancel={() => setIsEditing(false)} // Allow cancelling the edit
        />
      </div>
    );
  }


  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col h-full transform transition duration-300 hover:shadow-xl hover:scale-[1.01]">
      <div className="flex-1">
        <h3 className="text-xl font-bold text-gray-900 mb-2 truncate">{note.title}</h3>
        <p className="text-gray-700 whitespace-pre-wrap truncate">{note.content}</p>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500 mb-3">
          Last Updated: {formatDate(note.updatedAt)}
        </p>

        <div className="flex justify-end space-x-3">
          {/* Edit Button */}
          <button
            onClick={() => setIsEditing(true)}
            className="text-sm px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full hover:bg-yellow-200 transition duration-150"
          >
            Edit
          </button>
          
          {/* Delete Button */}
          <button
            onClick={() => {
              if (window.confirm(`Are you sure you want to delete the note: "${note.title}"?`)) {
                onDelete(note._id);
              }
            }}
            className="text-sm px-3 py-1 bg-red-100 text-red-800 rounded-full hover:bg-red-200 transition duration-150"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
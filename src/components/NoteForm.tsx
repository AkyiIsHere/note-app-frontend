import React, { useState, useEffect } from 'react';
import type { NoteFormData } from '@/types';

type NoteFormProps = {
  initialData?: NoteFormData; 
  onNoteSubmit: (formData: NoteFormData) => void; 
  onCancel?: () => void; 
}

const NoteForm: React.FC<NoteFormProps> = ({ initialData, onNoteSubmit, onCancel }) => {
  const isEditing = !!initialData;
  const [formData, setFormData] = useState<NoteFormData>({
    title: initialData?.title || '',
    content: initialData?.content || '',
  });

  useEffect(() => {
    setFormData({
      title: initialData?.title || '',
      content: initialData?.content || '',
    });
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim()) {
        alert('Title and content cannot be empty.');
        return;
    }
    onNoteSubmit(formData);

    if (!isEditing) {
        setFormData({ title: '', content: '' });
    }
  };

  return (
    <div className={`p-6 rounded-lg shadow-xl ${isEditing ? 'bg-yellow-50 border-2 border-yellow-300' : 'bg-white'}`}>
      <h3 className="text-xl font-bold mb-4 text-gray-800">
        {isEditing ? '✏️ Edit Note' : '➕ Add New Note'}
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Title Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="A short descriptive title"
          />
        </div>

        {/* Content Textarea */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="content">Content</label>
          <textarea
            id="content"
            name="content"
            rows={4}
            value={formData.content}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 resize-none"
            placeholder="Write your note content here..."
          />
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            type="submit"
            className={`flex-1 py-2 px-4 rounded-md text-white font-semibold transition duration-150 ${
              isEditing ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isEditing ? 'Save Changes' : 'Create Note'}
          </button>
          
          {isEditing && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="py-2 px-4 bg-gray-300 text-gray-800 font-semibold rounded-md hover:bg-gray-400 transition duration-150"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default NoteForm;
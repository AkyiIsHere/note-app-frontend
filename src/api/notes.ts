import type { NoteFormData } from "@/types";
import api from "./index";

const getNotes = async () => {
	const res = await api.get(`notes`);
	return res;
};


const getNoteById = async (id:string) => {
	const res = await api.get(`notes/${id}`);
	return res.data;
};

const createNote = async (noteData:NoteFormData) => {
	const res = await api.post("notes", noteData);
	return res.data;
};

const updateNoteByID = async (id:string, noteData:NoteFormData) => {
	const res = await api.put(`notes/${id}`, noteData);
	return res.data;
};

const deleteNoteByID = async (id:string) => {
	const res = await api.delete(`notes/${id}`);
	return res.data;
}

export {
	getNotes,
    getNoteById,
    createNote,
    updateNoteByID,
    deleteNoteByID
};
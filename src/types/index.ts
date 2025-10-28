type User = {
  _id: string;
  email: string;
  password: string;
}

type LoginForm = {
  email: string;
  password: string;
}

type Note = {
  _id: string; 
  title: string;
  content: string;
  owner: string; 
  createdAt: string; 
  updatedAt: string;
}

type NoteFormData = {
  title: string;
  content: string;
}

type loginData = {
  email: string;
  password: string;
}

export type {User, Note, NoteFormData, LoginForm, loginData};
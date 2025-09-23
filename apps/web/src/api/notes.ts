import { api } from "./client";

export type Note = {
  id: string;
  notebookId: string;
  title: string;
  content: string;
  createdAt: string;
  pinned?: boolean;
  archived?: boolean;
  trashed?: boolean;
};

export async function fetchNotes(notebookId: string) {
  const res = await api.get<Note[]>(`/notebooks/${notebookId}/notes`);
  return res.data;
}

export async function fetchNote(id: string) {
  const res = await api.get<Note>(`/notes/${id}`);
  return res.data;
}

export async function createNote(notebookId: string, data: { title: string; content: string }) {
  const res = await api.post<Note>(`/notebooks/${notebookId}/notes`, data);
  return res.data;
}

export async function updateNote(id: string, data: Partial<Note>) {
  const res = await api.put<Note>(`/notes/${id}`, data);
  return res.data;
}

export async function deleteNote(id: string) {
  const res = await api.delete<Note>(`/notes/${id}`);
  return res.data;
}


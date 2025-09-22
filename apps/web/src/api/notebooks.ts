import { api } from "./client";

export type Notebook = {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
};

export async function fetchNotebooks() {
  const res = await api.get<Notebook[]>("/notebooks");
  return res.data;
}

export async function fetchNotebook(id: string) {
  const res = await api.get<Notebook>(`/notebooks/${id}`);
  return res.data;
}

export async function createNotebook(data: { name: string; description?: string }) {
  const res = await api.post<Notebook>("/notebooks", data);
  return res.data;
}

export async function updateNotebook(id: string, data: { name: string; description?: string }) {
  const res = await api.put<Notebook>(`/notebooks/${id}`, data);
  return res.data;
}

export async function deleteNotebook(id: string) {
  const res = await api.delete<Notebook>(`/notebooks/${id}`);
  return res.data;
}

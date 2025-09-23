import { FastifyInstance } from "fastify";

type Note = {
  id: string;
  notebookId: string;
  title: string;
  content: string;
  createdAt: string;
  pinned?: boolean;
  archived?: boolean;
  trashed?: boolean;
};

const notes: Note[] = [];

export async function notesRoutes(app: FastifyInstance) {
  
  // List notes in a notebook
  app.get("/notebooks/:notebookId/notes", async (req) => {
    const { notebookId } = req.params as { notebookId: string };
    return notes.filter(n => n.notebookId === notebookId);
  });

  // Create note in notebook
  app.post("/notebooks/:notebookId/notes", async (req) => {
    const { notebookId } = req.params as { notebookId: string };
    const body = req.body as { title: string; content: string };
    const newNote: Note = {
      id: Date.now().toString(),
      notebookId,
      title: body.title,
      content: body.content,
      createdAt: new Date().toISOString(),
    };
    notes.push(newNote);
    return newNote;
  });

  // Get single note
  app.get("/notes/:id", async (req, res) => {
    const { id } = req.params as { id: string };
    const note = notes.find(n => n.id === id);
    if (!note) return res.status(404).send({ error: "Note not found" });
    return note;
  });

  // Update note
  app.put("/notes/:id", async (req, res) => {
    const { id } = req.params as { id: string };
    const body = req.body as Partial<Note>;
    const note = notes.find(n => n.id === id);
    if (!note) return res.status(404).send({ error: "Note not found" });

    Object.assign(note, body);
    return note;
  });

  // Delete note permanently
  app.delete("/notes/:id", async (req, res) => {
    const { id } = req.params as { id: string };
    const idx = notes.findIndex(n => n.id === id);
    if (idx === -1) return res.status(404).send({ error: "Note not found" });

    const removed = notes.splice(idx, 1);
    return removed[0];
  });
  
}

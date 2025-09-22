import { FastifyInstance } from "fastify";

type Notebook = {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
};

const notebooks: Notebook[] = [
  { id: "1", name: "Personal", createdAt: new Date().toISOString() },
  { id: "2", name: "Work", createdAt: new Date().toISOString() },
];

export async function notebooksRoutes(app: FastifyInstance) {
  // List all notebooks
  app.get("/notebooks", async () => {
    return notebooks;
  });

  // Get single notebook by ID
  app.get("/notebooks/:id", async (req, res) => {
    const { id } = req.params as { id: string };
    const notebook = notebooks.find(n => n.id === id);
    if (!notebook) return res.status(404).send({ error: "Notebook not found" });
    return notebook;
  });

  // Create new notebook
  app.post("/notebooks", async (req) => {
    const body = req.body as { name: string, description?: string };
    const newNotebook: Notebook = {
      id: Date.now().toString(),
      name: body.name,
      description: body.description,
      createdAt: new Date().toISOString(),
    };
    notebooks.push(newNotebook);
    return newNotebook;
  });

  // Update notebook
  app.put("/notebooks/:id", async (req, res) => {
    const { id } = req.params as { id: string };
    const body = req.body as { name: string, description?: string };
    const notebook = notebooks.find(n => n.id === id);
    if (!notebook) return res.status(404).send({ error: "Notebook not found" });

    notebook.name = body.name;
    notebook.description = body.description;
    return notebook;
  });

  // Delete notebook
  app.delete("/notebooks/:id", async (req, res) => {
    const { id } = req.params as { id: string };
    const idx = notebooks.findIndex(n => n.id === id);
    if (idx === -1) return res.status(404).send({ error: "Notebook not found" });

    const removed = notebooks.splice(idx, 1);
    return removed[0];
  });
}

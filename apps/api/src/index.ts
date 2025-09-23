import fastify from "fastify";
import cors from "@fastify/cors";
import { notebooksRoutes } from "./routes/notebooks";
import { notesRoutes } from "./routes/notes";

const app = fastify();

// Allow frontend origin (Vite dev server)
app.register(cors, {
  origin: ["http://localhost:5173"],
  credentials: true,
});

app.register(notebooksRoutes, { prefix: "/api" });
app.register(notesRoutes, { prefix: "/api" });

app.get("/health", async () => ({ status: "ok" }));

app.listen({ port: 3000 }, (err, addr) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`✅ API running at ${addr}`);
});

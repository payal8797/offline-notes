import fastify from "fastify";

const app = fastify();

app.get("/health", async () => ({ status: "ok" }));

app.listen({ port: 3000 }, (err, addr) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`✅ API running at ${addr}`);
});

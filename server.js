import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT) || 3000;
const currentDir = path.dirname(fileURLToPath(import.meta.url));
const buildDir = path.join(currentDir, "dist");

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.use(express.static(buildDir));

app.get("*", (_request, response) => {
  response.sendFile(path.join(buildDir, "index.html"), (error) => {
    if (error) {
      response.status(404).send("Build the app first with `npm run build`.");
    }
  });
});

app.listen(port, () => {
  console.log(`Negto Star portfolio is running on port ${port}`);
});

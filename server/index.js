import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import scores from "./routes/scores.js";
import { migrate } from "./migrate.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "../public")));

// Mount new feature routes here, one file per feature
app.use("/api/scores", scores);

app.get("/health", (req, res) => res.send("ok"));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "server error" });
});

await migrate();
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Dino game running on port ${port}`));

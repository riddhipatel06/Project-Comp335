import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

const MAX_SCORE = 10000000;

// Check database availability
router.use((req, res, next) => {
  if (!pool) {
    return res.status(503).json({
      error: "Database not configured",
    });
  }

  next();
});

// Get top 10 scores
router.get("/", async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      "SELECT name, score, created_at FROM scores ORDER BY score DESC LIMIT 10"
    );

    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// Get global high score
router.get("/high", async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      "SELECT COALESCE(MAX(score), 0) AS high FROM scores"
    );

    res.json({ highScore: rows[0].high });
  } catch (err) {
    next(err);
  }
});

// Submit a score
router.post("/", async (req, res, next) => {
  try {
    const { name, score } = req.body ?? {};

    if (
      !Number.isInteger(score) ||
      score < 0 ||
      score > MAX_SCORE
    ) {
      return res.status(400).json({
        error: "Invalid score",
      });
    }

    const cleanName =
      typeof name === "string" && name.trim()
        ? name.trim().slice(0, 20)
        : "anon";

    const { rows } = await pool.query(
      "INSERT INTO scores (name, score) VALUES ($1, $2) RETURNING id, name, score",
      [cleanName, score]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
import express from "express";
import jwt from "jsonwebtoken";
import Snippet from "../models/Snippet.js";

const router = express.Router();

const auth = (req, res, next) => {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  if (!token) return res.status(401).json({ message: "Unauthorized" });
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET || "dev_secret").id;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

router.get("/public", async (req, res) => {
  const { q, language } = req.query;
  const filter = { isPublic: true };
  if (language) filter.language = language.toLowerCase();
  if (q) filter.$text = { $search: q };
  const items = await Snippet.find(filter).sort({ updatedAt: -1 }).limit(50);
  res.json(items);
});

router.get("/", auth, async (req, res) => {
  const { q, language } = req.query;
  const filter = { owner: req.userId };
  if (language) filter.language = language.toLowerCase();
  if (q) filter.$text = { $search: q };
  const items = await Snippet.find(filter).sort({ updatedAt: -1 });
  res.json(items);
});

router.post("/", auth, async (req, res) => {
  const { title, language, code, tags, isPublic } = req.body;
  const snippet = await Snippet.create({
    owner: req.userId,
    title,
    language,
    code,
    tags: Array.isArray(tags) ? tags : [],
    isPublic: Boolean(isPublic),
  });
  res.status(201).json(snippet);
});

router.delete("/:id", auth, async (req, res) => {
  const deleted = await Snippet.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!deleted) return res.status(404).json({ message: "Snippet not found" });
  res.json({ message: "Deleted" });
});

export default router;

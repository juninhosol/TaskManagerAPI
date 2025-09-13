import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

dotenv.config();
const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Task Manager API with Postgres 🚀" });
});

// CREATE Task
app.post("/api/tasks", async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const task = await prisma.task.create({
      data: { title, description }
    });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

// READ all tasks
app.get("/api/tasks", async (req, res, next) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

// UPDATE Task
app.patch("/api/tasks/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;
    const task = await prisma.task.update({
      where: { id: parseInt(id) },
      data: { title, description, completed }
    });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// DELETE Task
app.delete("/api/tasks/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.task.delete({ where: { id: parseInt(id) } });
    res.json({ message: "Task deleted" });
  } catch (err) {
    next(err);
  }
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));

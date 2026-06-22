const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const tasks = [
  { id: 1, title: "Setup MongoDB Atlas", completed: true },
  { id: 2, title: "Build Express REST API", completed: true },
  { id: 3, title: "Connect React frontend", completed: false },
];

app.get("/api/tasks", (_req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const task = { id: Date.now(), title: req.body.title, completed: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.listen(PORT, () => {
  console.log(`MERN Task Manager API running on port ${PORT}`);
});
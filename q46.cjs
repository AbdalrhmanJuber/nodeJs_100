const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let todos = [
  { id: 1, title: "Buy milk", completed: false },
  { id: 2, title: "Read book", completed: true },
];
let nextId = 3;

function findIndex(id) {
  return todos.findIndex((t) => t.id === id);
}

app.get("/todos", (req, res) => {
  res.json(todos);
});

// GET /todos/:id - single todo
app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  res.json(todo);
});

// POST /todos - create new todo
// body: { title: string, completed?: boolean }
app.post("/todos", (req, res) => {
  const { title, completed = false } = req.body;
  if (!title || typeof title !== "string") {
    return res
      .status(400)
      .json({ message: "title is required and must be a string" });
  }
  const newTodo = {
    id: nextId++,
    title: title.trim(),
    completed: Boolean(completed),
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// PUT /todos/:id - replace/update a todo
// body: { title?: string, completed?: boolean }
app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = findIndex(id);
  if (idx === -1) return res.status(404).json({ message: "Todo not found" });

  const { title, completed } = req.body;
  if (title !== undefined && typeof title !== "string") {
    return res.status(400).json({ message: "title must be a string" });
  }
  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({ message: "completed must be a boolean" });
  }

  // update fields if provided
  if (title !== undefined) todos[idx].title = title.trim();
  if (completed !== undefined) todos[idx].completed = completed;

  res.json(todos[idx]);
});

// DELETE /todos/:id - delete a todo
app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = findIndex(id);
  if (idx === -1) return res.status(404).json({ message: "Todo not found" });

  const removed = todos.splice(idx, 1)[0];
  res.json({ message: "Deleted", todo: removed });
});

// Simple error handler (optional)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Todo API (in-memory) running at http://localhost:${PORT}`);
});

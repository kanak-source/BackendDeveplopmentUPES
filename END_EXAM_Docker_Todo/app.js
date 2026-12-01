const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

const PORT = 3000;
const HOST = "0.0.0.0";

// Persistent data will be stored here.
// Inside Docker this path will be /app/data/todos.json
const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "todos.json");

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Create data directory if it does not exist
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Create todos.json if it does not exist
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

// Read todos from file
function readTodos() {
    try {
        const data = fs.readFileSync(DATA_FILE, "utf8");
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

// Save todos to file
function saveTodos(todos) {
    fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(todos, null, 2)
    );
}

// GET all todos
app.get("/api/todos", (req, res) => {
    const todos = readTodos();
    res.json(todos);
});

// ADD todo
app.post("/api/todos", (req, res) => {
    const title = req.body.title?.trim();

    if (!title) {
        return res.status(400).json({
            message: "Todo title is required"
        });
    }

    const todos = readTodos();

    const newTodo = {
        id: Date.now(),
        title: title,
        completed: false
    };

    todos.push(newTodo);
    saveTodos(todos);

    res.status(201).json(newTodo);
});

// TOGGLE todo status
app.put("/api/todos/:id", (req, res) => {
    const todos = readTodos();
    const id = Number(req.params.id);

    const todo = todos.find(todo => todo.id === id);

    if (!todo) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    todo.completed = !todo.completed;

    saveTodos(todos);

    res.json(todo);
});

// DELETE todo
app.delete("/api/todos/:id", (req, res) => {
    const todos = readTodos();
    const id = Number(req.params.id);

    const updatedTodos = todos.filter(
        todo => todo.id !== id
    );

    if (updatedTodos.length === todos.length) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    saveTodos(updatedTodos);

    res.json({
        message: "Todo deleted successfully"
    });
});

// Start server
app.listen(PORT, HOST, () => {
    console.log(`Todo app running on http://${HOST}:${PORT}`);
    console.log(`Persistent data file: ${DATA_FILE}`);
});
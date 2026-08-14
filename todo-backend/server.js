const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
const Todo = require("./models/todo");


// Alle Todos anzeigen
app.get("/todos", async (req, res) => {
try {
const category = req.query.category;

let todos;

if (category) {
todos = await Todo.find({ category: category });
} else {
todos = await Todo.find();
}

res.json(todos);
} catch (error) {
res.status(500).json({ message: error.message });
}
});





app.use(express.json());

// Todo erstellen
app.post("/todos", async (req, res) => {
try {
const todo = new Todo({
title: req.body.title,
description: req.body.description,
completed: req.body.completed,
category: req.body.category
});
const savedTodo = await todo.save();
res.status(201).json(savedTodo);
} catch (error) {
res.status(400).json({ message: error.message });
}
});



// Todo aktualisieren
app.put("/todos/:id", async (req, res) => {
try {
const todo = await Todo.findByIdAndUpdate(
req.params.id,
req.body,
{
    title: req.body.title,
description: req.body.description,
completed: req.body.completed,
category: req.body.category

},

{ new: true }
);

if (!todo) {
return res.status(404).json({ message: "Todo nicht gefunden" });
}

res.json(todo);
} catch (error) {
res.status(400).json({ message: error.message });
}
});

// Todo Löschen
app.delete("/todos/:id", async (req, res) => {
try {
const todo = await Todo.findByIdAndDelete(req.params.id);

if (!todo) {
return res.status(404).json({ message: "Todo nicht gefunden" });
}

res.json({ message: "Todo gelöscht" });
} catch (error) {
res.status(500).json({ message: error.message });
}
});


mongoose.connect(process.env.MONGO_URI)
.then(() => {
console.log("MongoDB verbunden!");
})
.catch((error) => {
console.log("MongoDB Fehler:", error);
});

app.get("/", (req, res) => {
res.send("Todo Backend läuft!");
});

const PORT = 3000;

app.listen(PORT, () => {
console.log(`Server läuft auf http://localhost:${PORT}`);
});
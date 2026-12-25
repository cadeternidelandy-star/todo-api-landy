require('dotenv').config();

const express = require('express');
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('To-Do API is ready!');
});
let todos = [
    {
        id: 1,
        task: "Complete Week 4 assignment",
        completed: false
    },
    {
        id: 2,
        task: "Deploy API on Render",
        completed: false
    }
];

// GET all tasks
app.get('/todos', (req, res) => {
    res.json(todos);
});
// POST - Create a new task
app.post('/todos', (req, res) => {
    const { task, dueDate } = req.body;

    // Check if a task was provided
    if (typeof task !== 'string' || !task.trim()) {
        return res.status(400).json({
            error: 'Task is required'
        });
    }

    // Create the new task
    const newTodo = {
        id: Math.max(0, ...todos.map(todo => todo.id)) + 1,
        task: task.trim(),
        completed: false,
        dueDate: dueDate || null
    };

    // Add it to the list
    todos.push(newTodo);

    // Return the new task
    res.status(201).json(newTodo);
});
// GET - Retrieve a single task by ID
app.get('/todos/:id', (req, res) => {
    const id = Number(req.params.id);

    // Find the task
    const todo = todos.find(t => t.id === id);

    // Check if the task exists
    if (!todo) {
        return res.status(404).json({
            error: 'Task not found'
        });
    }

    // Return the task
    res.json(todo);
});
// PATCH - Update an existing task
app.patch('/todos/:id', (req, res) => {
    const id = Number(req.params.id);

    // Find the task
    const todo = todos.find(t => t.id === id);

    // Check if the task exists
    if (!todo) {
        return res.status(404).json({
            error: 'Task not found'
        });
    }

    // Get the updated information
    const { task, completed, dueDate } = req.body;

    // Validate and update the task
    if (task !== undefined) {
        if (typeof task !== 'string' || !task.trim()) {
            return res.status(400).json({
                error: 'Task must be non-empty text'
            });
        }
        todo.task = task.trim();
    }

    if (completed !== undefined) {
        if (typeof completed !== 'boolean') {
            return res.status(400).json({
                error: 'Completed must be true or false'
            });
        }
        todo.completed = completed;
    }

    if (dueDate !== undefined) {
        todo.dueDate = dueDate;
    }

    // Return the updated task
    res.json(todo);
});
// DELETE - Remove a task by ID
app.delete('/todos/:id', (req, res) => {
    const id = Number(req.params.id);

    // Find the task
    const todo = todos.find(t => t.id === id);

    // Check if the task exists
    if (!todo) {
        return res.status(404).json({
            error: 'Task not found'
        });
    }

    // Remove the task
    todos = todos.filter(t => t.id !== id);

    // Confirm deletion
    res.status(200).json({
        message: 'Task deleted successfully'
    });
});

app.listen(PORT, () => {
    console.log(`API is running on port ${PORT}`);
});
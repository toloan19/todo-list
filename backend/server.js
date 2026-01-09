const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let todos = [];

app.get('/todos', (req, res) => {
    res.json(todos);
});

app.post('/todos', (req, res) => {
    const newTodo = { 
        task: req.body.task, 
        completed: false 
    };
    todos.push(newTodo);
    res.json({ message: "Đã thêm thành công" });
});

app.delete('/todos/:id', (req, res) => {
    const index = req.params.id; 
    todos.splice(index, 1); 
    res.json({ message: "Đã xoá thành công" });
});

app.listen(3000);
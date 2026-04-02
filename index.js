require ('dotenv').config();

const express = require('express');
const cors = require ('cors')
const app = express();

app.use(express.json());
app.use(cors('*'));
let todos = [
    {id: 1, task: 'Learn Node.js', completed: false},
    {id: 2, task: 'Build CRUD API', completed: false},
];

app.get('/todos', (req, res) => {
    res.status(200).json(todos);
});


app.post('/todos', (req, res) => {
    const { task } = req.body;
    if (!task) return res.status(400).json({ error: 'Task is required!'});
    const newTodo = {id: todos.length + 1, ...req.body, task, completed: false}; //Auto Id
    todos.push(newTodo);
    res.status(201).json(newTodo); //Echo back

}); 
app.get('/todos/:id', (req, res) =>{
    const id = parseInt(req.params.id);
    const todo = todos.find ((t)=> t.id === id);
    if (!todo) return res.status(404).json({message: 'Todo not found'});
    res.status(200).json(todo);
});

app.patch('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find ((t)=> t.id === id);
    if (!todo) return res.status(404).json({message: 'Todo not found'});
    Object.assign(todo, req.body);
    res.status(200).json(todo);
});

app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = todos.length;
    todos =todos.filter((t) => t.id !== id);
    if (todos.length === initialLength)
        return res.status(404).json({error: 'Not Found!' });
    res.status(204).send()
});

app.use((err, req, res, next) => {
    res.status(500).json({error : 'Server error!'});
});


// const newTodo ={
//     id: todos.length + 1,
//     task: req.body.task,
//     completed : false,
//     dueDate: req.body.dueDate || null
// }
// todos.push(newTodo)

// app.get("/", (req, res) => {
//     res.send("Todo API is ready!")
// });
// app.post("/todos", (req, res) => {
//     const  newTodo ={id: todos.length + 1, task: req.body.task, completed: false};
//     todos.push(newTodo)
//     res.status(201).json(newTodo)
// });
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`server is listening on Port ${PORT}`);
});

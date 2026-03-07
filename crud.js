require("dotenv").config();
const express = require('express')
const app = express()
const port = 3000

//Initialize the middle ware(pasrsing middleware)
app.use(express.json())

//Create a fake database with exisiting data
let todos = [
    { id: 1, task:'Learn Node.Js', completed:false},
    { id: 2, task:'Build CRUD API', completed:false},
    { id: 3, task:'Create the New project', completed:true}
]

//Next is to write our first end point (todos) - Get request
app.get('/todos', (req, res) => {
    res.status(200).json(todos)  //send array as Jso

})

//Post Request (CREATING A NEW TODO)
app.post('/todos', (req, res) => {
    const newTodo = {id: todos.length + 1, ...req.body}
    todos.push(newTodo)
    res.status(201).json(newTodo)
})

// Patch Update = partial
    app.patch( '/todos/:id', (req, res) => {
    const todo = todos.find(t => t.id === parseInt(req.params.id)); //find array
    if (!todo) return res.status(404).json({message: 'Todo not found'})
    Object.assign(todo, req.body)
    res.status(200).json(todo)
})

//Delete
app.delete('/todos/:id', (req, res) =>{
    const id = parseInt(req.params.id)
    const initialLength = todos.length
    todos = todos.filter(t => t.id !== id)
    if (todos.length === initialLength)
        return res.status(404).json({message: 'Todo not found'})
    res.status(204).send()
})

//Create the server
const PORT = process.env.PORT || 3500


app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`)
})


//week-3-crud-todooapi:https//github.com/skenpo2/week3-crud-todo-api.git
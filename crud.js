require("dotenv").config();
const express = require('express');
const cors = require ('cors');
const app = express();
const { validateTodoPost } = require('./middleware/validator');

const { validateTodoPatch } = require('./middleware/validatorPatch');


//importing the custom middleware
const logRequest = require ("./middleware/logger");
const validateTodo = require('./middleware/validator')   // only needed when you are trying to do a post request



//Initialize the middle ware(global middleware)
app.use(logRequest);
app.use(express.json());        //app.use('cors'); //used to communicate with other API'S Ffrom the front end, no matter the server routhe address


//Create a fake database with exisiting data
let todos = [
    { id: 1, task:'Learn Node.Js', completed:false},
    { id: 2, task:'Build CRUD API', completed:false},
    { id: 3, task:'Create the New project', completed:true}
]

 
//- Get ALL request---Next is to write our first end point (todos) 
app.get('/todos/completed', (req, res, next) => {
    try {
        const completed = todos.filter(t => t.completed);
        res.status(200).json(completed);
    } catch (error) {
        next(error);
    }
});
//Get one todo
app.get('/todos/id/:id', (req, res, next) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            throw new Error("Invalid ID");
        }

        const todo = todos.find(t => t.id === id);

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.status(200).json(todo);

    } catch (error) {
        next(error);
    }
});


// POST Request (CREATING A NEW TODO)
app.post('/todos', validateTodoPost, (req, res, next) => {
    try {
        const { task } = req.body;
        const newTodo = { id: todos.length + 1, task, completed: req.body.completed ?? false };
        todos.push(newTodo);
        res.status(201).json(newTodo);
    } catch (error) {
        next(error);
    }
});


// PATCH Update = partial
app.patch('/todos/:id', validateTodoPatch, (req, res, next) => {
    try {
        const todo = todos.find(t => t.id === parseInt(req.params.id));
        if (!todo) return res.status(404).json({ message: 'Todo not found' });

        Object.assign(todo, req.body);
        res.status(200).json(todo);
    } catch (error) {
        next(error);
    }
});


//Delete
app.delete('/todos/:id', (req, res, next) =>{
  try {
      const id = parseInt(req.params.id)
    const initialLength = todos.length
    todos = todos.filter(t => t.id !== id)
    if (todos.length === initialLength)
        return res.status(404).json({message: 'Todo not found'})
    res.status(204).send()
  } catch (error) {
    
    next(error)
  }
})

//Create the server

// ERROR HANDLER — must come BEFORE liste()
const errorhandler = require ("./middleware/errorhandler")
app.use(errorhandler);



// Start server LAST
const PORT = process.env.PORT || 3500
app.listen(PORT, () => {
console.log(`server is running on ${PORT}`)
})


//week-3-crud-todooapi:https//github.com/skenpo2/week3-crud-todo-api.git
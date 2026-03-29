require("dotenv").config();
const express = require('express');
const cors = require ('cors');
const app = express();
const { validateTodoPost } = require('./middleware/validator');
const Todo = require('./models/todo.models');

const { validateTodoPatch } = require('./middleware/validatorPatch');
const connectDB = require('./database/db')

//importing the custom middleware
const logRequest = require ("./middleware/logger");
const validateTodo = require('./middleware/validator')   // only needed when you are trying to do a post request



//Initialize the middle ware(global middleware)
app.use(logRequest);
app.use(express.json());        //app.use('cors'); //used to communicate with other API'S Ffrom the front end, no matter the server routhe address
connectDB();

// Create a fake database with exisiting data
// let todos = [
//     { id: 1, task:'Learn Node.Js',            completed:false},
//     { id: 2, task:'Build CRUD API',             completed:false},
//     { id: 3, task:'Create the New project',     completed:true}
// ]

// Get ALL todos
app.get('/todos', async (req, res, next) => {
    try {
        const todos = await Todo.find();
        res.status(200).json(todos);
    } catch (error) {
        next(error);
    }
 });


    // Query route: GET /todos?completed=true/false
   app.get('/todos', async (req, res, next) => {
    try {
        const { completed } = req.query;

        let filter = {};

        if (completed !== undefined) {
            filter.completed = completed === "true";
        }

        const todos = await Todo.find(filter);
        res.status(200).json(todos);
    } catch (error) {
        next(error);
    }
});



 



//- Get ALL request---Next is to write our first end point (todos) 
app.get('/todos/completed', async (req, res, next) => {
    try {

        const completed = await Todo.find({ completed: true });
        res.status(200).json(completed);
    } catch (error) {
        next(error);
    }
});





    //Get one todo
    app.get('/todos/id/:id', async (req, res, next) => {
    try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
    }

    res.status(200).json(todo);
    } catch (error) {
    next(error);
    }
});


// POST Request (CREATING A NEW TODO)
app.post('/todos', validateTodoPost, async (req, res, next) => {
    try {
        const { task, completed } = req.body;

        const newTodo = new Todo({
            task,
            completed: completed ?? false
        });

        const savedTodo = await newTodo.save();

        res.status(201).json(savedTodo);
    } catch (error) {
        next(error);
    }
});


// PATCH Update = partial
app.patch('/todos/:id', validateTodoPatch, async (req, res, next) => {
    try {
        const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, req.body,
            { new: true }
        );

        if (!updatedTodo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.status(200).json(updatedTodo);
    } catch (error) {
        next(error);
    }
});


//Delete
app.delete('/todos/:id', async (req, res, next) => {
    try {
        const deletedTodo = await Todo.findByIdAndDelete(req.params.id);

        if (!deletedTodo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.status(200).json({message : `Todo ${req.params.id} deletd`});
    } catch (error) {
        next(error);
    }
});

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
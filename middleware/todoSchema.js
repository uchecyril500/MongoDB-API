
// middleware/todoSchema.js
const Joi = require('joi');   //Imports Joi, the validation library.

// Define the base schema for a todo
const todoSchema = Joi.object({              //- Imports Joi, the validation library.
    task: Joi.string().min(3).max(100),
    completed: Joi.boolean()
});

module.exports = todoSchema;
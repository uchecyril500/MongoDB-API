


// middleware/validator.js -POST
const todoSchema = require('./todoSchema');

// POST validator: requires task, optional completed
const validateTodoPost = (req, res, next) => {
    // For POST, we want task to be required
    const schema = todoSchema.fork(['task'], field => field.required());

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }

    next();
};

module.exports = { validateTodoPost };









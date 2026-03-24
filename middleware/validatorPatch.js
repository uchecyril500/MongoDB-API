
//Create PATCH validator (partial update)-Create PATCH validator 

// middleware/validatorPatch.js
const todoSchema = require('./todoSchema');

// PATCH validator: all fields optional but validated if present
const validateTodoPatch = (req, res, next) => {
    // For PATCH, we allow partial updates, so no field is required.
    const schema = todoSchema; // as-is

    const { error } = schema.validate(req.body, { allowUnknown: false });

    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }

    next();
};

module.exports = { validateTodoPatch };
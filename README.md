MongoDB Todo API — Node.js + Express + Mongoose

 fully‑featured Todo API built with Node.js, Express, and MongoDB (Mongoose). 
 This project demonstrates clean backend architecture, schema validation, middleware design, query filtering, and deployment readiness.


Features
• 	Full CRUD operations (Create, Read, Update, Delete)
• 	MongoDB persistence using Mongoose
• 	Input validation using Joi
• 	Custom middleware (logger + error handler)
• 	Query filtering ()
• 	Timestamps for all documents
• 	Clean async/await structure
• 	Ready for deployment on Render


WEEK-6-CRUD-API/
│
├── crud.js
├── .env
├── package.json
│
├── database/
│   └── db.js
│
├── models/
│   └── todo.models.js
│
├── middleware/
│   ├── logger.js
│   ├── validator.js
│   ├── validatorPatch.js
│   ├── todoSchema.js
│   └── errorhandler.js

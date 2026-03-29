const mongoose = require('mongoose');

const connectDB = async () => {

   try {
     await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB connected');
    
   } catch (error) { 
      
         console.error(' DB Connection Failed:', error.message);
        process.exit(1); // stop the server

   }
};

module.exports = connectDB ;
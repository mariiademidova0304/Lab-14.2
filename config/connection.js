const mongoose = require('mongoose');
require('dotenv').config();
 
mongoose.connect(process.env.MONGO_URI)
.then(() => {
        console.log(`Successfully connected to MongoDB`);
    })
    .catch(error => console.error('Connection error', error));
 
module.exports = mongoose.connection;
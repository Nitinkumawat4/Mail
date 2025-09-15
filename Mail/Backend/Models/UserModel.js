const mongoose = require('mongoose');
const connectDB = require("../db/Db");

// Declare the Schema of the Mongo model
const userSchema = new mongoose.Schema({
   name: String,
   email: String,
   password: String,
   cnfrmpassword: String,
});

// Call connectDB to establish the database connection
connectDB();

// Create UserModel using the connection
const UserModel = mongoose.model("User", userSchema); // Assuming "User" is the collection name

// Export the model
module.exports = UserModel;

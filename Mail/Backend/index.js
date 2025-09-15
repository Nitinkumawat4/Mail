const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const  UserModel = require('./Models/UserModel')
const jwt = require('jsonwebtoken'); 
const bcrypt = require('bcrypt'); 


const app = express();
app.use(express.json());
app.use(cors());

// app.post("/login", (req,res) => {
//     const {email, password} = req.body;
//     UserModel.findOne({email: email})
//     .then(user => {
//       if(user) {
//       if(user.password === password) {
//         res.json("Success");
//       } else {
//         res.json("the password is incorrect")
//       }
//     } else {
//         res.json("No record existed")
//     }
// })
// })
app.post('/register', async (req, res) => {
  try {
    const { email, password,name } = req.body;
    
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user with the hashed password
    const newUser = await UserModel.create({
      name:name,
      email: email,
      password: hashedPassword // Save hashed password to database
      // Other user data can be added here
    });
    newUser.password = undefined;

   return res.status(201).json({message:"User Registered Successfully",data:newUser})
  } catch (error) {
    res.status(500).json({ message: error.message }); // Handle error
  }
});

// login api

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  UserModel.findOne({ email: email })
    .then(user => {
      if (user) {
        bcrypt.compare(password, user.password, (err, result) => {
          if (err) {
            return res.status(500).json({ message: "Internal Server Error" });
          }
          if (result) {
            const token = jwt.sign({ email: user.email, name: user.name }, "jwt-secret-key", { expiresIn: "1d" }); // changed expiresIn
            res.cookie('token', token);
            return res.status(201).json({ message: "Successfully Login" });
          } else {
            return res.status(400).json({ message: "Password Is Incorrect." });
          }
        });
      } else {
        res.status(404).json({ message: 'User not exist' }); // changed status code
      }
    })
    .catch(err => res.status(500).json({ message: err.message }));
});



app.listen('5000', () => {
  console.log("server is running on port 5000");
  console.log("Mongodb is connected");
});
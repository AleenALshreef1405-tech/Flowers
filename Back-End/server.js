 
const dotenv = require('dotenv'); 
dotenv.config(); 
 
// Import required packages 
const express = require('express'); 
const mongoose = require('mongoose'); 
const cors = require('cors'); 
 
// Import Mongoose model for Registration collection 
const Registration = require('./models/Registration'); 
 
// Create Express app 
const app = express(); 
 
// Use PORT from .env or default 5000 
const PORT = process.env.PORT || 5000; 
 
// MIDDLEWARE 
 
// Allow front-end website (different port) to call this API 
app.use(cors()); 
 
// Parse JSON request bodies (from forms or Postman) 
app.use(express.json()); 
 
// ROUTES  
 
// Basic test route to verify backend is running 
app.get('/', (req, res) => { 
  res.send('CS3810T backend is running'); 
}); 
 
// POST /api/register to Save new registration 
app.post('/api/register', async (req, res) => { 
  try { 
    // Data sent from the front-end (HTML form or Postman) 
    const { fullName, email, phone, course, mode, notes } = req.body; 
 
    // Validation: make sure mandatory fields are provided 
    if (!fullName || !email || !phone || !course) { 
      return res.status(400).json({ 
        message: 'Missing required fields (fullName, email, phone, course).' 
      }); 
    } 
 
    // Create a new MongoDB document using the model 
Front-End_Folder 
 
    const newRegistration = new Registration({ 
      fullName, 
      email, 
      phone, 
      course, 
      mode, 
      notes 
    }); 
 
    // Save document into MongoDB Atlas 
    await newRegistration.save(); 
 
    // Send success response 
    res.status(201).json({ 
      message: 'Registration saved successfully', 
      registration: newRegistration 
    }); 
 
  } catch (error) { 
    console.error('Error saving registration:', error); 
    res.status(500).json({ 
      message: 'Server error. Please try again later.' 
    }); 
  } 
}); 
 
// DATABASE + SERVER STARTUP 
 
// Connect to MongoDB Atlas and then start the server 
async function start() { 
  try { 
    // Confirm connection string exists 
    if (!process.env.MONGODB_URI) { 
      throw new Error('MONGODB_URI missing in .env'); 
    } 
 
    // Connect to MongoDB Atlas via Mongoose 
    await mongoose.connect(process.env.MONGODB_URI); 
    console.log('Connected to MongoDB Atlas'); 
 
    // Start Express server 
    app.listen(PORT, () => { 
      console.log(`Server running at: http://localhost:${PORT}`); 
    }); 
 
  } catch (err) { 
    console.error('MongoDB connection failed:', err); 
    process.exit(1); // Stop app if database fails 
  } 
} 
 
start(); // Call the function to run the app 

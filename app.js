
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware to parse JSON data
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/AuthDB')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// Authentication routes
const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});

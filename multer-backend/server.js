require('dotenv').config();
const express = require('express');
// const cors = require('cors');
const uploadRoutes = require('./routes/upload.routes');

const app = express();

// Middleware
// app.use(cors({ origin: "http://localhost:5173" })); // Only frontend allowed
app.use(express.json());

// Routes
app.use("/api", uploadRoutes);

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});

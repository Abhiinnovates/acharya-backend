const express = require("express");
const cors = require("cors");

// Initialize the Express App
const app = express();

// Middleware (The security guards)
app.use(cors()); // Allows your website to send data here
app.use(express.json()); // Tells the server to read JSON data

// -----------------------------------------
// API ROUTES (The Endpoints)
// -----------------------------------------

// A simple test route to make sure the server is awake
app.get("/", (req, res) => {
  res.send("Acharya Wellness API is running perfectly!");
});

// The Booking Route (This catches the data from your frontend)
app.post("/api/bookings", (req, res) => {
  const bookingData = req.body;

  // Log it to the terminal to prove we got it
  console.log("🚨 NEW RETREAT BOOKING RECEIVED 🚨");
  console.log("Name:", bookingData.name);
  console.log("Email:", bookingData.email);
  console.log("Package:", bookingData.package);

  // Send a success message back to the website
  res.status(200).json({
    status: "success",
    message: "Your retreat request has been received securely.",
  });
});

// -----------------------------------------
// START THE SERVER
// -----------------------------------------
const PORT = process.env.PORT || 5000;
  console.log(`✅ Server is successfully running on http://localhost:${PORT}`);
});

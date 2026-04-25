const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// ✅ MongoDB CONNECTION (LOCAL - COMPASS)
mongoose.connect("mongodb://127.0.0.1:27017/coffeeDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));


// Simple coffee data (you can later move this to DB)
const coffees = [
  {
    id: 1,
    name: "Cappuccino",
    price: 120,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
  },
  {
    id: 2,
    name: "Latte",
    price: 150,
    image: "https://images.unsplash.com/photo-1523942839745-7848d0b2b8b1"
  },
  {
    id: 3,
    name: "Espresso",
    price: 100,
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
  }
];


// ✅ GET COFFEE LIST API
app.get("/coffees", (req, res) => {
  res.json(coffees);
});


// ✅ LOGIN API
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    res.json({ success: true, message: "Login successful" });
  } else {
    res.json({ success: false, message: "Invalid credentials" });
  }
});


// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
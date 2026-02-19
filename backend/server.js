
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB=require("./config/db");
const authMiddleware = require("./middleware/authMiddleware");
const rideRoutes = require("./routes/rideRoutes");

const authRoutes = require("./routes/authRoutes");

const app = express();

connectDB();

// middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/rides", rideRoutes);



app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user,
  });
});

// test route
app.get("/", (req, res) => {
  res.send("Cab Bidding API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



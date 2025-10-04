const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db.js");
const authRouter = require("./routes/auth.routes.js");
const cookieParser = require("cookie-parser");
const cors = require("cors"); // make sure you import cors

dotenv.config();  // loads variables from .env file

const app = express(); // <-- declare app first

// Enable CORS
app.use(cors({
  origin: "http://localhost:5173", // React dev server
  credentials: true,               // allow cookies
}));

const port = process.env.PORT || 4500;

// Middleware
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api", authRouter);

// Start server and connect DB
app.listen(port, () => {
  console.log(`Server has started on port ${port}`);
  connectDB();
});

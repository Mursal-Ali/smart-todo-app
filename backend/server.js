const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes//taskRoutes");
const userRoutes = require("./routes/userRoutes");

dotenv.config();

// creating the server
const app = express();

// mongoDB now connected
connectDB();

// middlewares
app.use(express.json());
app.use(cors());
// mounting grouped routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);

// test route
app.get("/", (req, res) => {
  res.send("API is actively running...");
});

// starting the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// backend/server.js
const express = require('express');
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");
connectDB();
const authRoutes = require("./routes/authRoutes");
const articleRoutes = require("./routes/articleRoutes");



// middlewares
app.use(express.json());          // for parsing JSON
app.use(cors());                  // enable CORS
app.use(morgan("dev"));           // request logging

app.use("/api/auth", authRoutes);
app.use("/api/tickets", require("./routes/ticketRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));


app.use("/api/articles", articleRoutes);
app.use("/api/admin/articles", articleRoutes);

app.use("/api/users", require("./routes/userRoutes"));



// sample route
app.get("/healthz", (req, res) => {
  res.json({ status: "ok" });
});

// listen
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

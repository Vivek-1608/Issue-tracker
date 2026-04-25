const express = require("express");
const issueRoutes = require("./routes/issueRoutes");

const app = express();
app.use(express.json());

// Routes
app.use("/api/issues", issueRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("Issue Tracker API is running 🚀");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
const contentRoutes = require("./routes/contentRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());   // ← This line is important

app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
    res.send("AI Content Manager Backend Running");
});
app.use("/api/content", contentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
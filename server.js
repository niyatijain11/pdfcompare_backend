const express = require("express");
const cors = require("cors");
const path = require("path"); // NEW

require("dotenv").config();

const db = require("./models");

const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// NEW
// Makes uploads folder accessible through browser
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

db.connectDB();

app.get("/", (req, res) => {
    res.json({
        status: 200,
        message: "Login signup backend is running"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
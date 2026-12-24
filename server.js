const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes.js");
const propertyRoutes = require("./routes/propertyRoutes.js");
const inquiryRoutes = require("./routes/inquiryRoutes.js");
const contactRoutes = require("./routes/contactRoutes.js");



dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/property", propertyRoutes);
app.use("/api/inquiry", inquiryRoutes);
app.use("/api/contact", contactRoutes);


// Global Error Handler
app.use((err, req, res, next) => {
    console.error("GLOBAL ERROR:", err.message);
    console.error("STACK:", err.stack);
    res.status(err.status || 500).json({
        message: err.message || "Internal Server Error",
        error: err.message
    });
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

const port = process.env.PORT || 5000;
app.listen(port, "0.0.0.0", () => console.log(`Server running on port ${port}`));

const User = require("../models/User.js");

const adminCheck = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user || user.role !== "admin") {
            return res.status(403).json({ message: "Admin access required" });
        }

        next();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = adminCheck;
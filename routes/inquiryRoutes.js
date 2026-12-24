const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware.js");
const adminCheck = require("../middleware/adminCheck.js");
const {
    createInquiry,
    getAllInquiries,
    getSingleInquiry,
    updateInquiryStatus,
    deleteInquiry
} = require("../controllers/inquiryController.js");

// ✅ Route: Create New Inquiry (Public)
router.post("/", createInquiry);

// ✅ Route: Admin Access Routes (Protected)
router.get("/", protect, adminCheck, getAllInquiries);
router.get("/:id", protect, adminCheck, getSingleInquiry);
router.put("/:id/status", protect, adminCheck, updateInquiryStatus);
router.delete("/:id", protect, adminCheck, deleteInquiry);

module.exports = router;

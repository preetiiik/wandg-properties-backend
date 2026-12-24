const express = require("express");
const {
    addProperty,
    getProperties,
    getPropertyById,
    getMyProperties,
    updateProperty,
    deleteProperty,
    getPendingProperties,
    approveProperty,
    rejectProperty,
    getAllPropertiesAdmin,
    searchProperties,
    testFilters,
    getFeaturedProperties,
    getRecentProperties
} = require("../controllers/propertyController.js");

const protect = require("../middleware/authMiddleware.js");
const adminCheck = require("../middleware/adminCheck.js");
const upload = require("../middleware/upload.js");

const router = express.Router();

// Public Routes
router.get("/", getProperties);
router.get("/featured", getFeaturedProperties);
router.get("/recent", getRecentProperties);
router.get("/search/query", searchProperties);
router.get("/test/filters", testFilters);
router.get("/property/:id", getPropertyById);

// User Routes (Protected)
router.post("/add", protect, upload.array("images", 20), addProperty);
router.get("/my-properties", protect, getMyProperties);
router.put("/update/:id", protect, upload.array("images", 20), updateProperty);
router.delete("/delete/:id", protect, deleteProperty);

// Admin Routes (Protected + Admin Check)
router.get("/admin/all", protect, adminCheck, getAllPropertiesAdmin);
router.get("/admin/pending", protect, adminCheck, getPendingProperties);
router.put("/admin/approve/:id", protect, adminCheck, approveProperty);
router.put("/admin/reject/:id", protect, adminCheck, rejectProperty);
router.put("/admin/update/:id", protect, adminCheck, upload.array("images", 20), updateProperty);
router.delete("/admin/delete/:id", protect, adminCheck, deleteProperty);

module.exports = router;
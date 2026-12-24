const express = require("express");
const { createContact, getContacts } = require("../controllers/contactController");
const protect = require("../middleware/authMiddleware");
const adminCheck = require("../middleware/adminCheck");

const router = express.Router();

router.post("/", createContact);
router.get("/admin", protect, adminCheck, getContacts);

module.exports = router;

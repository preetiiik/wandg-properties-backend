const Inquiry = require("../models/Inquiry.js");
const Property = require("../models/Property.js");

// ✅ Create New Inquiry (Public)
const createInquiry = async (req, res) => {
    try {
        const { fullName, phoneNumber, message, propertyId } = req.body;

        // Validating Inputs
        if (!fullName || !phoneNumber || !message || !propertyId) {
            return res.status(400).json({ message: "Please provide all required fields (fullName, phoneNumber, message, propertyId)" });
        }

        // Check if property exists
        const property = await Property.findById(propertyId);
        if (!property) {
            return res.status(404).json({ message: "Property not found" });
        }

        const inquiry = await Inquiry.create({
            fullName,
            phoneNumber,
            message,
            property: propertyId
        });

        res.status(201).json({
            message: "Inquiry submitted successfully",
            data: inquiry
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ✅ Get All Inquiries (Admin only)
const getAllInquiries = async (req, res) => {
    try {
        const inquiries = await Inquiry.find()
            .populate("property", "basicDetails location pricing images")
            .sort({ createdAt: -1 });

        res.status(200).json(inquiries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ✅ Get Single Inquiry (Admin only)
const getSingleInquiry = async (req, res) => {
    try {
        const inquiry = await Inquiry.findById(req.params.id)
            .populate("property", "basicDetails location pricing images");

        if (!inquiry) {
            return res.status(404).json({ message: "Inquiry not found" });
        }

        res.status(200).json(inquiry);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ✅ Update Inquiry Status (Admin only)
const updateInquiryStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const inquiry = await Inquiry.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!inquiry) {
            return res.status(404).json({ message: "Inquiry not found" });
        }

        res.status(200).json({
            message: "Inquiry status updated successfully",
            data: inquiry
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ✅ Delete Inquiry (Admin only)
const deleteInquiry = async (req, res) => {
    try {
        const inquiry = await Inquiry.findByIdAndDelete(req.params.id);

        if (!inquiry) {
            return res.status(404).json({ message: "Inquiry not found" });
        }

        res.status(200).json({ message: "Inquiry deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createInquiry,
    getAllInquiries,
    getSingleInquiry,
    updateInquiryStatus,
    deleteInquiry
};

const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, "Full name is required"],
            trim: true,
        },
        phoneNumber: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true,
        },
        message: {
            type: String,
            required: [true, "Message is required"],
            trim: true,
        },
        property: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Property",
            required: [true, "Property reference is required"],
        },
        status: {
            type: String,
            enum: ["pending", "viewed", "contacted", "resolved"],
            default: "pending",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Inquiry", inquirySchema);

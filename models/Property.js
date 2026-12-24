// const mongoose = require("mongoose");

// const propertySchema = new mongoose.Schema({
//     user: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User"
//     },

//     propertyType: {
//         type: String,
//         enum: [
//             "residential",
//             "commercial",
//             "industrial",
//             "agriculture",
//             "warehouse"
//         ]
//     },

//     // ✅ Common Fields
//     basicDetails: {
//         title: String,
//         description: String
//     },

//     location: {
//         address: String,
//         city: String,
//         state: String,
//         pincode: String
//     },

//     pricing: {
//         price: Number,
//         negotiable: Boolean
//     },

//     // ✅ Dynamic Specifications
//     specifications: {
//         type: Object
//     }

// }, { timestamps: true });

// module.exports = mongoose.model("Property", propertySchema);

const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        name: {
            type: String,
        },
        number: {
            type: String,
        },

        propertyType: {
            type: String,
            enum: ["office_space", "commercial_land", "industrial_land", "agriculture", "warehouse"],
        },

        // ✅ Basic Details
        basicDetails: {
            title: {
                type: String,
            },
            listingType: {
                type: String,
                enum: ["lease", "sale"],
            },
            propertyStatus: {
                type: String,
                enum: ["available", "sold", "under_construction"],
            },
        },

        // ✅ Location Details
        location: {
            state: String,
            city: String,
            district: String,
            taluka: String,
            village: String,
            landmark: String,
            hissa: String,
            hobli: String,
            plotNo: String,
            area: String,
            fullAddress: String,
        },

        // ✅ Pricing
        pricing: {
            price: {
                type: Number,
            },
            priceDetails: String,
            deposit: Number,
            rent: Number,
            rentPerArea: Number,
            description: String,
        },

        // ✅ Dynamic Specifications
        specifications: {
            type: Object,
            default: {},
        },
        images: [
            {
                type: String
            }
        ],
        status: {
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending"
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
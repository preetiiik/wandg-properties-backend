const Property = require("../models/Property.js");

const safeParseJSON = (value) => {
    if (value === undefined || value === null || value === "") return undefined;
    if (typeof value === "object") return value;
    if (typeof value !== "string") return value;
    try {
        return JSON.parse(value);
    } catch (_) {
        // if not valid JSON, allow string (for simple input)
        return value;
    }
};

// Add Property
const addProperty = async (req, res) => {
    try {
        console.log("=== ADD PROPERTY REQUEST ===");
        console.log("USER:", req.user);
        console.log("BODY:", JSON.stringify(req.body, null, 2));
        console.log("FILES COUNT:", req.files ? req.files.length : 0);

        const propertyType = req.body.propertyType;
        const name = req.body.name;
        const number = req.body.number;
        const basicDetails = safeParseJSON(req.body.basicDetails);
        const location = safeParseJSON(req.body.location);
        const pricing = safeParseJSON(req.body.pricing);
        const specifications = safeParseJSON(req.body.specifications);

        console.log("PARSED - propertyType:", propertyType);
        console.log("PARSED - basicDetails:", basicDetails);
        console.log("PARSED - location:", location);
        console.log("PARSED - pricing:", pricing);
        console.log("PARSED - specifications:", specifications);

        const imageUrls = (req.files || []).map(file => file.path);
        console.log("IMAGE URLS:", imageUrls);

        const propertyData = {
            user: req.user._id,
            name: name,
            number: number,
            images: imageUrls,
            status: "pending",
        };

        if (propertyType) propertyData.propertyType = propertyType;
        if (basicDetails) propertyData.basicDetails = basicDetails;
        if (location) propertyData.location = location;
        if (pricing) propertyData.pricing = pricing;
        if (specifications) propertyData.specifications = specifications;

        console.log("PROPERTY DATA TO SAVE:", JSON.stringify(propertyData, null, 2));

        const property = await Property.create(propertyData);

        console.log("PROPERTY CREATED SUCCESSFULLY");
        res.status(201).json(property);
    } catch (error) {
        console.error("ADD PROPERTY ERROR MESSAGE:", error.message);
        console.error("ERROR NAME:", error.name);
        console.error("ERROR DETAILS:", error);

        if (error.name === "ValidationError") {
            const details = Object.keys(error.errors).reduce((acc, key) => {
                acc[key] = error.errors[key].message;
                return acc;
            }, {});
            return res.status(400).json({ message: "Validation error", details: details });
        }

        res.status(500).json({
            message: error.message || "An error occurred while adding property",
            errorName: error.name,
            errorDetails: error.message
        });
    }
};


// Get All Properties (Paginated)
const getProperties = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const total = await Property.countDocuments({ status: "approved" });
        const properties = await Property.find({ status: "approved" })
            .populate("user", "name email")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        res.json({
            count: properties.length,
            total,
            page,
            totalPages: Math.ceil(total / limit),
            properties
        });
    } catch (error) {
        console.log("GET PROPERTIES ERROR:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==========================================
// ⭐ Get Featured Properties (Maximum Inquiries)
// ==========================================
const getFeaturedProperties = async (req, res) => {
    try {
        const properties = await Property.aggregate([
            { $match: { status: "approved" } },
            {
                $lookup: {
                    from: "inquiries",
                    localField: "_id",
                    foreignField: "property",
                    as: "inquiries"
                }
            },
            {
                $addFields: {
                    inquiryCount: { $size: "$inquiries" }
                }
            },
            { $match: { inquiryCount: { $gt: 0 } } },
            { $sort: { inquiryCount: -1 } },
            { $project: { inquiries: 0 } },
            { $limit: 10 }
        ]);

        const populatedProperties = await Property.populate(properties, { path: "user", select: "name email" });

        res.json(populatedProperties);
    } catch (error) {
        console.log("FEATURED PROPERTIES ERROR:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==========================================
// 🆕 Get Recently Added Properties
// ==========================================
const getRecentProperties = async (req, res) => {
    try {
        const properties = await Property.find({ status: "approved" })
            .populate("user", "name email")
            .sort({ createdAt: -1 })
            .limit(10);

        res.json(properties);
    } catch (error) {
        console.log("RECENT PROPERTIES ERROR:", error);
        res.status(500).json({ message: error.message });
    }
};

// Get Single Property
const getPropertyById = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({ message: "Property not found" });
        }

        res.json(property);
    } catch (error) {
        console.log("GET PROPERTY BY ID ERROR:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==========================================
// ✅ Admin: Get All Pending Properties
// ==========================================
const getPendingProperties = async (req, res) => {
    try {
        const properties = await Property.find({ status: "pending" })
            .populate("user", "name email");

        res.json(properties);
    } catch (error) {
        console.log("PENDING ERROR:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==========================================
// ✅ Admin: Approve Property
// ==========================================
const approveProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({ message: "Property not found" });
        }

        property.status = "approved";
        await property.save();

        res.json({ message: "Property approved successfully" });
    } catch (error) {
        console.log("APPROVE ERROR:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==========================================
// ❌ Admin: Reject Property
// ==========================================
const rejectProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({ message: "Property not found" });
        }

        property.status = "rejected";
        await property.save();

        res.json({ message: "Property rejected" });
    } catch (error) {
        console.log("REJECT ERROR:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==========================================
// ✅ Get My Properties (User)
// ==========================================
const getMyProperties = async (req, res) => {
    try {
        const properties = await Property.find({ user: req.user._id })
            .populate("user", "name email");

        res.json(properties);
    } catch (error) {
        console.log("GET MY PROPERTIES ERROR:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==========================================
// ✅ Update Property (User/Owner/Admin)
// ==========================================
const updateProperty = async (req, res) => {
    try {
        console.log("=== UPDATE PROPERTY REQUEST ===");
        console.log("ID:", req.params.id);
        console.log("USER:", req.user);
        
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({ message: "Property not found" });
        }

        // Check if user is owner or admin
        const isAdmin = req.user && req.user.role === "admin";
        const isOwner = property.user && property.user.toString() === req.user._id.toString();

        if (!isOwner && !isAdmin) {
            return res.status(403).json({ message: "Not authorized to update this property" });
        }

        // 1. Parsing Inputs using safeParseJSON (supporting both JSON strings and objects)
        const propertyType = req.body.propertyType;
        const name = req.body.name;
        const number = req.body.number;
        const basicDetails = safeParseJSON(req.body.basicDetails);
        const location = safeParseJSON(req.body.location);
        const pricing = safeParseJSON(req.body.pricing);
        const specifications = safeParseJSON(req.body.specifications);
        const status = req.body.status;

        // 2. Update Top Level Fields
        if (propertyType) property.propertyType = propertyType;
        if (name) property.name = name;
        if (number) property.number = number;
        
        // Only admin can update the approval status directly through this API
        if (isAdmin && status) {
            property.status = status;
        }

        // 3. Update Nested Objects (Merging to avoid data loss)
        if (basicDetails && typeof basicDetails === "object") {
            property.basicDetails = { ...property.basicDetails, ...basicDetails };
        }
        
        if (location && typeof location === "object") {
            property.location = { ...property.location, ...location };
        }
        
        if (pricing && typeof pricing === "object") {
            property.pricing = { ...property.pricing, ...pricing };
        }
        
        if (specifications && typeof specifications === "object") {
            property.specifications = { ...property.specifications, ...specifications };
        }

        // 4. Handle Images
        // If frontend sends 'existingImages' as an array of URLs, we keep those
        // This allows the user to delete specific images from the frontend
        const existingImages = safeParseJSON(req.body.existingImages);
        if (existingImages && Array.isArray(existingImages)) {
            property.images = existingImages;
        }

        // Add new images if any are uploaded
        if (req.files && req.files.length > 0) {
            const newImageUrls = req.files.map(file => file.path);
            property.images = [...(property.images || []), ...newImageUrls];
        }

        // 5. Final Save
        const updatedProperty = await property.save();
        
        console.log("PROPERTY UPDATED SUCCESSFULLY");
        res.json(updatedProperty);
    } catch (error) {
        console.error("UPDATE PROPERTY ERROR:", error.message);
        
        if (error.name === "ValidationError") {
            const details = Object.keys(error.errors).reduce((acc, key) => {
                acc[key] = error.errors[key].message;
                return acc;
            }, {});
            return res.status(400).json({ message: "Validation error", details: details });
        }

        res.status(500).json({ 
            message: error.message || "An error occurred while updating property" 
        });
    }
};

// ==========================================
// 🗑️ Delete Property (User/Owner)
// ==========================================
const deleteProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({ message: "Property not found" });
        }

        // Check if user is owner or admin
        if (property.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({ message: "Not authorized to delete this property" });
        }

        await Property.findByIdAndDelete(req.params.id);
        res.json({ message: "Property deleted successfully" });
    } catch (error) {
        console.log("DELETE PROPERTY ERROR:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==========================================
// 👨‍💼 Admin: Get All Properties (All Statuses)
// ==========================================
const getAllPropertiesAdmin = async (req, res) => {
    try {
        const { status, propertyType, minPrice, maxPrice } = req.query;
        let filter = {};

        if (status) filter.status = status;
        if (propertyType) filter.propertyType = propertyType;
        if (minPrice || maxPrice) {
            filter["pricing.price"] = {};
            if (minPrice) filter["pricing.price"].$gte = minPrice;
            if (maxPrice) filter["pricing.price"].$lte = maxPrice;
        }

        const properties = await Property.find(filter)
            .populate("user", "name email role")
            .sort({ createdAt: -1 });

        res.json(properties);
    } catch (error) {
        console.log("GET ALL ADMIN ERROR:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==========================================
// 🔍 Search Properties (Public) - Enhanced with Size & Specifications Filters
// ==========================================
const searchProperties = async (req, res) => {
    try {
        const { 
            keyword, 
            propertyType, 
            minPrice, 
            maxPrice, 
            budget,
            location, 
            minSize, 
            maxSize, 
            specifications,
            amenities,
            sortBy 
        } = req.query;
        
        let filter = { status: "approved" };

        // ✅ Keyword search
        if (keyword) {
            filter.$or = [
                { "basicDetails.title": { $regex: keyword, $options: "i" } },
                { "location.city": { $regex: keyword, $options: "i" } },
                { "location.state": { $regex: keyword, $options: "i" } },
                { "location.district": { $regex: keyword, $options: "i" } },
                { "location.fullAddress": { $regex: keyword, $options: "i" } }
            ];
        }

        // ✅ Property Type Filter
        if (propertyType) {
            filter.propertyType = propertyType;
        }

        // ✅ Location Filter
        if (location) {
            const locationRegex = { $regex: location, $options: "i" };
            if (filter.$or) {
                // If keyword search already added $or, we refine it or add separate conditions
                // For simplicity, we'll push to existing $or or create new one
                filter.$or.push(
                    { "location.fullAddress": locationRegex },
                    { "location.state": locationRegex },
                    { "location.city": locationRegex },
                    { "location.district": locationRegex }
                );
            } else {
                filter.$or = [
                    { "location.fullAddress": locationRegex },
                    { "location.state": locationRegex },
                    { "location.city": locationRegex },
                    { "location.district": locationRegex }
                ];
            }
        }

        // ✅ Price / Budget Range Filter
        const priceFilter = {};
        if (minPrice) priceFilter.$gte = parseInt(minPrice);
        
        // Use 'budget' as maxPrice if provided, otherwise use maxPrice
        const effectiveMaxPrice = budget || maxPrice;
        if (effectiveMaxPrice) priceFilter.$lte = parseInt(effectiveMaxPrice);

        if (Object.keys(priceFilter).length > 0) {
            filter["pricing.price"] = priceFilter;
        }

        // ✅ Size Filter
        if (minSize || maxSize) {
            const sizeValueFilter = {};
            if (minSize) sizeValueFilter.$gte = parseInt(minSize);
            if (maxSize) sizeValueFilter.$lte = parseInt(maxSize);

            // Check multiple possible size fields in specifications
            const sizeFields = ["size", "builtUpArea", "totalArea", "plotArea", "area"];
            const sizeOR = sizeFields.map(field => ({
                [`specifications.${field}`]: sizeValueFilter
            }));
            
            // Also check location.area if it's stored there (though model says String)
            // sizeOR.push({ "location.area": sizeValueFilter });

            if (filter.$and) {
                filter.$and.push({ $or: sizeOR });
            } else {
                filter.$and = [{ $or: sizeOR }];
            }
        }

        // ✅ Amenities Filter
        if (amenities) {
            // Can be array or comma separated string
            const amenitiesList = Array.isArray(amenities) 
                ? amenities 
                : amenities.split(",").map(a => a.trim());

            if (amenitiesList.length > 0) {
                // Check if any of these amenities are present in specifications
                // This assumes specifications might have keys like { parking: "Yes", lift: "Yes" }
                // or an amenities array { amenities: ["Parking", "Lift"] }
                const amenityConditions = amenitiesList.map(amenity => {
                    const lowAmenity = amenity.toLowerCase();
                    return {
                        $or: [
                            { [`specifications.${lowAmenity}`]: { $regex: "^(yes|true|available)$", $options: "i" } },
                            { [`specifications.${amenity}`]: { $regex: "^(yes|true|available)$", $options: "i" } },
                            { "specifications.amenities": { $regex: amenity, $options: "i" } }
                        ]
                    };
                });

                if (filter.$and) {
                    filter.$and.push(...amenityConditions);
                } else {
                    filter.$and = amenityConditions;
                }
            }
        }

        // ✅ Dynamic Specifications Filter
        if (specifications) {
            try {
                const specFilters = typeof specifications === 'string' 
                    ? JSON.parse(specifications) 
                    : specifications;
                
                Object.keys(specFilters).forEach(key => {
                    const specKey = `specifications.${key}`;
                    const specValue = specFilters[key];
                    
                    if (typeof specValue === 'string') {
                        filter[specKey] = { $regex: specValue, $options: "i" };
                    } else {
                        filter[specKey] = specValue;
                    }
                });
            } catch (e) {
                console.log("Invalid specifications format:", specifications);
            }
        }

        // ✅ Sorting Logic
        let sortOption = { createdAt: -1 };
        if (sortBy === "priceLowToHigh") {
            sortOption = { "pricing.price": 1 };
        } else if (sortBy === "priceHighToLow") {
            sortOption = { "pricing.price": -1 };
        } else if (sortBy === "newest") {
            sortOption = { createdAt: -1 };
        }

        // ✅ Pagination Logic
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        console.log("SEARCH FILTER APPLIED:", JSON.stringify(filter, null, 2));

        // Get total count for pagination metadata
        const total = await Property.countDocuments(filter);

        const properties = await Property.find(filter)
            .populate("user", "name email")
            .sort(sortOption)
            .skip(skip)
            .limit(limit);

        res.json({ 
            count: properties.length, 
            total,
            page,
            totalPages: Math.ceil(total / limit),
            filters: {
                keyword,
                propertyType,
                priceRange: { minPrice, maxPrice, budget },
                sizeRange: { minSize, maxSize },
                location,
                amenities,
                specifications,
                sortBy
            },
            properties 
        });
    } catch (error) {
        console.log("SEARCH ERROR:", error);
        res.status(500).json({ message: error.message, details: error.toString() });
    }
};

// ==========================================
// 🧪 Test API - Check All Available Properties & Filters
// ==========================================
const testFilters = async (req, res) => {
    try {
        const allProperties = await Property.find({ status: "approved" })
            .populate("user", "name email")
            .limit(5);

        // Get unique property types
        const propertyTypes = await Property.distinct("propertyType", { status: "approved" });
        
        // Get sample specifications
        const sampleSpecs = await Property.find({ status: "approved" })
            .select("specifications")
            .limit(5);

        res.json({
            message: "Filter Test Results",
            totalProperties: await Property.countDocuments({ status: "approved" }),
            availablePropertyTypes: propertyTypes,
            sampleProperties: allProperties,
            sampleSpecifications: sampleSpecs,
            testQueries: {
                propertyType: "/api/property/search/query?propertyType=office_space",
                size: "/api/property/search/query?minSize=10000&maxSize=50000",
                budget: "/api/property/search/query?budget=10000000",
                sortBy: "/api/property/search/query?sortBy=priceLowToHigh",
                amenities: "/api/property/search/query?amenities=Parking,Lift",
                specifications: "/api/property/search/query?specifications={\"amenity\":\"Parking\"}",
                combined: "/api/property/search/query?propertyType=office_space&budget=5000000&minSize=5000&sortBy=newest&amenities=Parking"
            }
        });
    } catch (error) {
        console.log("TEST FILTER ERROR:", error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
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
};
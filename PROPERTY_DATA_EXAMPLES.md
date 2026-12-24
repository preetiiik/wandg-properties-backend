# 📋 Property Data Examples for Testing

This document shows example property data with all the fields needed for the new filters to work properly.

---

## 🏢 Office Space Example

**Property Type:** `office_space`
**Filters:** PropertyType, Price, Size, Specifications (Parking, Lift)

### Add Property Request:
```javascript
// Method: POST /api/property/add
// With Authorization Bearer Token

// Body (multipart/form-data):
{
  propertyType: "office_space",
  
  basicDetails: JSON.stringify({
    title: "Premium Office Space in Bodakdev",
    listingType: "lease",
    propertyStatus: "available"
  }),
  
  location: JSON.stringify({
    state: "Gujarat",
    district: "Ahmedabad",
    taluka: "Bodakdev",
    village: "-",
    landmark: "Near SG Highway",
    plotNo: "A-123",
    area: "Bodakdev",
    fullAddress: "123 ABC Plaza, Bodakdev, Ahmedabad, Gujarat 380054"
  }),
  
  pricing: JSON.stringify({
    price: 45000,  // Monthly rent
    description: "Per month lease"
  }),
  
  specifications: JSON.stringify({
    size: 25000,
    builtUpArea: 25000,
    parking: "Yes",
    parkingSpaces: 10,
    lift: "yes",
    floor: "5th",
    washrooms: 4,
    power: "3phase",
    water: "24/7 supply",
    amenities: "Parking, Lift, Conference Room, Cafeteria"
  }),
  
  images: [file1.jpg, file2.jpg]  // Upload files
}
```

### Search This Property:
```
# By property type
/api/property/search/query?propertyType=office_space

# By size
/api/property/search/query?minSize=20000&maxSize=30000

# By parking availability
/api/property/search/query?specifications={"parking":"Yes"}

# By combined filters
/api/property/search/query?propertyType=office_space&minPrice=40000&maxPrice=50000&minSize=20000&specifications={"parking":"Yes"}
```

---

## 🏭 Industrial Land Example

**Property Type:** `industrial_land`
**Filters:** PropertyType, Price, Size, Specifications (Power, Water)

### Property Data:
```javascript
{
  propertyType: "industrial_land",
  
  basicDetails: JSON.stringify({
    title: "Large Industrial Land Plot with 3-Phase Power",
    listingType: "sale",
    propertyStatus: "available"
  }),
  
  location: JSON.stringify({
    state: "Gujarat",
    district: "Ahmedabad",
    taluka: "Sanand",
    village: "Chaugaon",
    landmark: "Industrial Estate",
    plotNo: "IND-456",
    area: "Sanand",
    fullAddress: "Plot IND-456, Sanand Industrial Estate, Ahmedabad"
  }),
  
  pricing: JSON.stringify({
    price: 50000000,  // 5 crore
    description: "Freehold land"
  }),
  
  specifications: JSON.stringify({
    totalArea: 100000,  // sqft
    plotArea: 100000,
    power: "3phase",
    powerCapacity: "500 units",
    water: "Borewell",
    waterTanker: "Available",
    road: "40ft access",
    nearbyFactory: "Yes",
    zoning: "Industrial",
    approvalStatus: "Approved"
  })
}
```

### Search This Property:
```
# Industrial properties
/api/property/search/query?propertyType=industrial_land

# Large industrial land
/api/property/search/query?propertyType=industrial_land&minSize=50000&maxSize=200000

# With 3-phase power
/api/property/search/query?propertyType=industrial_land&specifications={"power":"3phase"}

# By budget and specifications
/api/property/search/query?propertyType=industrial_land&minPrice=40000000&maxPrice=60000000&minSize=80000&specifications={"water":"Borewell"}
```

---

## 🌾 Agriculture Land Example

**Property Type:** `agriculture`
**Filters:** PropertyType, Size, Specifications (Irrigation, Soil Type)

### Property Data:
```javascript
{
  propertyType: "agriculture",
  
  basicDetails: JSON.stringify({
    title: "Fertile Agricultural Land with Irrigation",
    listingType: "sale",
    propertyStatus: "available"
  }),
  
  location: JSON.stringify({
    state: "Gujarat",
    district: "Vadodara",
    taluka: "Dabhoi",
    village: "Narmada Villages",
    landmark: "Near Narmada Canal",
    plotNo: "AG-789",
    area: "Agricultural Zone",
    fullAddress: "Plot AG-789, Dabhoi Taluka, Vadodara District"
  }),
  
  pricing: JSON.stringify({
    price: 5000000,  // 50 lakhs
    description: "Per plot"
  }),
  
  specifications: JSON.stringify({
    totalArea: 50000,  // sqft
    plotArea: 50000,
    soilType: "Black soil",
    cropType: "Sugar cane, Cotton",
    irrigation: "Canal water",
    waterAvailability: "Perennial",
    roadAccess: "Paved road",
    electricityConnection: "Yes",
    lastCropYield: "Good"
  })
}
```

### Search This Property:
```
# Agriculture properties
/api/property/search/query?propertyType=agriculture

# Large farm land
/api/property/search/query?propertyType=agriculture&minSize=30000

# With good irrigation
/api/property/search/query?specifications={"irrigation":"Canal water"}

# Quality land under budget
/api/property/search/query?propertyType=agriculture&maxPrice=10000000&specifications={"soilType":"Black soil","waterAvailability":"Perennial"}
```

---

## 🏗️ Commercial Land Example

**Property Type:** `commercial_land`
**Filters:** PropertyType, Price, Size, Specifications (Corner Plot, Corner Entry)

### Property Data:
```javascript
{
  propertyType: "commercial_land",
  
  basicDetails: JSON.stringify({
    title: "Prime Corner Commercial Plot Ready for Development",
    listingType: "sale",
    propertyStatus: "available"
  }),
  
  location: JSON.stringify({
    state: "Gujarat",
    district: "Ahmedabad",
    taluka: "Maninagar",
    village: "-",
    landmark: "Main Road Junction",
    plotNo: "COM-555",
    area: "Maninagar",
    fullAddress: "COM-555, Main Road, Maninagar, Ahmedabad"
  }),
  
  pricing: JSON.stringify({
    price: 75000000,  // 7.5 crore
    description: "Freehold, Ready to develop"
  }),
  
  specifications: JSON.stringify({
    totalArea: 75000,  // sqft
    plotArea: 75000,
    cornerPlot: "Yes",
    roadFacing: "100ft",
    buildingHeight: "G+10 allowed",
    parking: "Required as per norms",
    utilities: "All available",
    commercialCompliance: "Yes",
    floodZone: "No"
  })
}
```

### Search This Property:
```
# Commercial land
/api/property/search/query?propertyType=commercial_land

# Premium commercial land
/api/property/search/query?propertyType=commercial_land&minPrice=50000000&minSize=50000

# Corner properties
/api/property/search/query?propertyType=commercial_land&specifications={"cornerPlot":"Yes"}

# Development-ready properties
/api/property/search/query?propertyType=commercial_land&specifications={"commercialCompliance":"Yes","buildingHeight":"G+10 allowed"}
```

---

## 🏭 Warehouse Example

**Property Type:** `warehouse`
**Filters:** PropertyType, Price, Size, Specifications (Ceiling Height, Loading Dock)

### Property Data:
```javascript
{
  propertyType: "warehouse",
  
  basicDetails: JSON.stringify({
    title: "Modern Warehouse with Loading Dock Facility",
    listingType: "lease",
    propertyStatus: "available"
  }),
  
  location: JSON.stringify({
    state: "Gujarat",
    district: "Ahmedabad",
    taluka: "Isanpur",
    village: "-",
    landmark: "Industrial Area",
    plotNo: "WH-888",
    area: "Isanpur",
    fullAddress: "WH-888, Industrial Area, Isanpur, Ahmedabad"
  }),
  
  pricing: JSON.stringify({
    price: 30000,  // Monthly rent
    description: "Lease per sq ft - Rs 25"
  }),
  
  specifications: JSON.stringify({
    size: 120000,  // sqft
    builtUpArea: 120000,
    ceilingHeight: "30ft",
    loadingDock: "Yes",
    docks: 4,
    clearanceHeight: "28ft",
    flooring: "Concrete - RCC",
    power: "3phase",
    powerBackup: "100 KVA",
    lighting: "Good",
    ventilation: "Adequate",
    security: "24x7"
  })
}
```

### Search This Property:
```
# All warehouses
/api/property/search/query?propertyType=warehouse

# Large warehouses
/api/property/search/query?propertyType=warehouse&minSize=100000

# With loading dock
/api/property/search/query?propertyType=warehouse&specifications={"loadingDock":"Yes"}

# Under budget with height requirements
/api/property/search/query?propertyType=warehouse&maxPrice=50000&specifications={"ceilingHeight":"30ft","power":"3phase"}
```

---

## 📝 Specifications Best Practices

### Standard Specification Fields

**For All Property Types:**
```json
{
  "area": "25000",           // sqft
  "accessibility": "Easy",
  "condition": "New",
  "parking": "Yes",
  "power": "Single/3phase",
  "water": "Available",
  "status": "Empty/Occupied"
}
```

**For Office Spaces:**
```json
{
  "size": "25000",
  "floor": "5th",
  "washrooms": "4",
  "lift": "yes",
  "parking": "Yes",
  "powerBackup": "Available",
  "airConditioning": "Central AC",
  "securitySystem": "CCTV",
  "fireExtinguisher": "Yes"
}
```

**For Industrial Land:**
```json
{
  "totalArea": "100000",
  "power": "3phase",
  "powerCapacity": "500 units",
  "water": "Borewell/Canal",
  "road": "40ft access",
  "zoning": "Industrial",
  "nearbyFactory": "Yes"
}
```

**For Agriculture:**
```json
{
  "totalArea": "50000",
  "soilType": "Black soil",
  "irrigation": "Canal/Borewell",
  "waterAvailability": "Perennial",
  "electricity": "Yes"
}
```

---

## 🔍 How Filters Map to Specifications

When you set specifications like this:
```json
specifications: {
  "parking": "Yes",
  "lift": "yes",
  "power": "3phase"
}
```

You can search with any of these:
```
?specifications={"parking":"Yes"}
?specifications={"lift":"yes"}
?specifications={"power":"3phase"}
?specifications={"parking":"Yes","power":"3phase"}  // Multiple specs
```

---

## ✅ Testing Data Creation Checklist

When creating test properties:

- [ ] Set propertyType to valid value
- [ ] Add price to pricing object
- [ ] Add size/builtUpArea/totalArea to specifications for size filters
- [ ] Add specific amenities to specifications for specification filters
- [ ] Make sure status is set to "approved" for search results
- [ ] Include complete location data
- [ ] Use JSON.stringify() for complex fields
- [ ] Test with `/test/filters` endpoint first

---

## 🎯 Example URLs with Real Scenarios

```
# Find cheap small offices for startup
/api/property/search/query?propertyType=office_space&maxPrice=2000000&maxSize=10000

# Find large warehouse with good power supply
/api/property/search/query?propertyType=warehouse&minSize=100000&specifications={"power":"3phase"}

# Find agriculture land with irrigation
/api/property/search?propertyType=agriculture&specifications={"irrigation":"Canal water"}

# Find commercial development land
/api/property/search/query?propertyType=commercial_land&specifications={"cornerPlot":"Yes","commercialCompliance":"Yes"}

# Find industrial with specific power needs
/api/property/search/query?propertyType=industrial_land&specifications={"power":"3phase","powerCapacity":"500"}
```

---

Use these examples to create test data in your database!

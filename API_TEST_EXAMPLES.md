# 🧪 API Test Examples - Enhanced Filters

## 📌 Base URL
```
http://localhost:5000
```

---

## ✅ Test 1: Basic Search (Property Type Filter)
**Issue:** propertyType filter was not working properly
**Status:** ✅ FIXED - Now fully functional

### Request:
```
GET /api/property/search/query?propertyType=office_space
```

### Expected Response:
```json
{
  "count": 3,
  "filters": {
    "keyword": null,
    "propertyType": "office_space",
    "priceRange": { "minPrice": null, "maxPrice": null },
    "sizeRange": { "minSize": null, "maxSize": null },
    "location": null,
    "specifications": null
  },
  "properties": [
    {
      "_id": "...",
      "propertyType": "office_space",
      "basicDetails": { "title": "Premium Office Space", ... },
      "pricing": { "price": 2500000 },
      "specifications": { ... }
    }
  ]
}
```

---

## ✅ Test 2: Size Filter (NEW FEATURE)
**Feature:** Filter properties by size (sqft)

### Request:
```
GET /api/property/search/query?minSize=10000&maxSize=50000
```

### What This Searches:
- `specifications.size`
- `specifications.builtUpArea`
- `specifications.totalArea`
- `specifications.plotArea`

### Expected Response:
Properties between 10,000 and 50,000 sqft

---

## ✅ Test 3: Specifications Filter (NEW FEATURE)
**Feature:** Filter by specific amenities and features

### Request (URL Encoded):
```
GET /api/property/search/query?specifications={"amenity":"Parking"}
```

### OR Using Query String Format:
```
GET /api/property/search/query?specifications.parking=Yes
```

### Example Specifications to Filter:
- `{"parkingAvailable":"Yes"}`
- `{"lift":"Available"}`
- `{"power":"3phase"}`
- `{"waterSupply":"Borewell"}`
- `{"amenity":"Parking,Lift,Power"}`

---

## ✅ Test 4: Combined Filters
**Feature:** Use multiple filters together

### Strong Request (All Filters):
```
GET /api/property/search/query?propertyType=office_space&minPrice=500000&maxPrice=5000000&minSize=5000&maxSize=100000&location=Ahmedabad
```

### Response Will Include:
- Only properties with type = "office_space"
- Price between 500,000 and 5,000,000
- Size between 5,000 and 100,000 sqft
- Located in or around Ahmedabad

---

## ✅ Test 5: Keyword + Property Type + Size
```
GET /api/property/search/query?keyword=premium&propertyType=commercial_land&minSize=20000&maxSize=50000
```

---

## ✅ Test 6: Price + Specifications Filter
```
GET /api/property/search/query?minPrice=1000000&maxPrice=10000000&specifications={"corner":"yes"}
```

---

## ✅ Test 7: Get Available Filters (Test Endpoint)
**New Endpoint:** Test what filters are available and see sample data

### Request:
```
GET /api/property/test/filters
```

### Response:
```json
{
  "message": "Filter Test Results",
  "totalProperties": 15,
  "availablePropertyTypes": [
    "office_space",
    "commercial_land",
    "industrial_land",
    "agriculture",
    "warehouse"
  ],
  "sampleProperties": [
    {
      "_id": "...",
      "propertyType": "office_space",
      "basicDetails": { "title": "..." },
      "specifications": { "size": 45000, "parking": "Yes" }
    }
  ],
  "sampleSpecifications": [
    { "specifications": { "size": 45000, "parking": "yes" } },
    { "specifications": { "builtUpArea": 50000, "lift": "yes" } }
  ],
  "testQueries": {
    "propertyType": "/api/property/search/query?propertyType=office_space",
    "size": "/api/property/search/query?minSize=10000&maxSize=50000",
    "specifications": "/api/property/search/query?specifications={\"amenity\":\"Parking\"}",
    "combined": "/api/property/search/query?propertyType=office_space&minPrice=100000&maxPrice=5000000&minSize=5000"
  }
}
```

---

## 🧪 Testing with cURL

### Test 1: Property Type Filter
```bash
curl "http://localhost:5000/api/property/search/query?propertyType=office_space"
```

### Test 2: Size Filter
```bash
curl "http://localhost:5000/api/property/search/query?minSize=10000&maxSize=50000"
```

### Test 3: Price + Size
```bash
curl "http://localhost:5000/api/property/search/query?minPrice=500000&maxPrice=5000000&minSize=5000"
```

### Test 4: Specifications Filter (URL Encoded)
```bash
curl "http://localhost:5000/api/property/search/query?specifications=%7B%22parking%22:%22Yes%22%7D"
```

### Test 5: All Filters Combined
```bash
curl "http://localhost:5000/api/property/search/query?propertyType=office_space&minPrice=500000&maxPrice=5000000&minSize=5000&maxSize=100000"
```

### Test 6: Get Filter Options
```bash
curl "http://localhost:5000/api/property/test/filters"
```

---

## 📋 Filter Field Mapping

| Filter Parameter | Searches In | Example |
|------------------|------------|---------|
| `keyword` | title, city, state, district | "office" |
| `propertyType` | propertyType (exact match) | "office_space" |
| `minPrice` / `maxPrice` | pricing.price | 1000000-5000000 |
| `minSize` / `maxSize` | size, builtUpArea, totalArea, plotArea | 10000-50000 |
| `location` | fullAddress, state, district | "Ahmedabad" |
| `specifications` | specifications.* (dynamic) | {"parking":"Yes"} |

---

## 🔧 How to Structure Specifications

### When Adding a Property:
```javascript
// POST /api/property/add
{
  "propertyType": "office_space",
  "basicDetails": JSON.stringify({
    "title": "Prime Office Space",
    "listingType": "sale"
  }),
  "specifications": JSON.stringify({
    "size": 45000,
    "builtUpArea": 45000,
    "parking": "Yes",
    "lift": "yes",
    "power": "3phase",
    "water": "24/7 supply",
    "amenity": "Conference Room, Cafeteria"
  })
}
```

### When Filtering:
```
GET /api/property/search/query?specifications={"parking":"Yes","power":"3phase"}
```

---

## 🎯 PropertyType Values
- `office_space` - Office spaces and commercial offices
- `commercial_land` - Commercial land for development
- `industrial_land` - Industrial zone land
- `agriculture` - Agricultural property
- `warehouse` - Warehouse and storage facilities

---

## ✨ New Features Summary

1. ✅ **Property Type Filter** - Now properly validated and working
2. ✅ **Size Filter** - Filter by min/max size in sqft
3. ✅ **Specifications Filter** - Dynamic filtering by any amenity/feature
4. ✅ **Combined Filters** - All filters work together seamlessly
5. ✅ **Test Endpoint** - `/api/property/test/filters` to check available options

---

## 🐛 Troubleshooting

### Issue: Specifications filter not returning results
**Solution:** Make sure specifications are stored in the database as JSON. When adding properties, send specifications as JSON string.

### Issue: Size filter not working
**Solution:** Ensure your properties have one of these fields in specifications:
- `size`
- `builtUpArea`
- `totalArea`
- `plotArea`

### Issue: Property type filter not finding results
**Solution:** Use exact property type values:
- `office_space` (not "Office Space")
- `commercial_land` (not "Commercial Land")
- etc.

---

## 📊 Response Structure

All search responses now include:
```json
{
  "count": 5,              // Number of results
  "filters": {             // Applied filters
    "keyword": "...",
    "propertyType": "...",
    "priceRange": { "minPrice": "...", "maxPrice": "..." },
    "sizeRange": { "minSize": "...", "maxSize": "..." },
    "location": "...",
    "specifications": "..."
  },
  "properties": [...]      // Filtered results
}
```

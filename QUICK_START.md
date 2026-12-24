# 🚀 Quick Start - Testing Enhanced Search API

## Prerequisites
- Server running on `http://localhost:5000`
- Some properties already added to the database
- Properties should have `status: "approved"` to appear in search results

---

## ⚡ 5-Minute Quick Test

### Step 1: Check What's Available
```bash
curl http://localhost:5000/api/property/test/filters
```
This shows you:
- How many properties exist
- What property types are available
- Sample properties and their specifications

---

### Step 2: Test Property Type Filter
```bash
curl "http://localhost:5000/api/property/search/query?propertyType=office_space"
```
Expected: Properties with `propertyType: "office_space"`

---

### Step 3: Test Size Filter
```bash
curl "http://localhost:5000/api/property/search/query?minSize=5000&maxSize=100000"
```
Expected: Properties with size between 5,000 and 100,000 sqft

---

### Step 4: Test Specifications Filter
```bash
curl "http://localhost:5000/api/property/search/query?specifications=%7B%22parking%22:%22Yes%22%7D"
```
Expected: Properties that have `parking: "Yes"` in specifications

---

### Step 5: Test Combined Filters
```bash
curl "http://localhost:5000/api/property/search/query?propertyType=office_space&minSize=5000&maxPrice=5000000"
```
Expected: Office spaces between 5,000 sqft and under 50 lakhs

---

## 🧪 Using Postman

### 1. Create New Request
- Method: **GET**
- URL: `http://localhost:5000/api/property/search/query`

### 2. Add Query Parameters (Params tab)

**For Size Filter:**
| Key | Value |
|-----|-------|
| minSize | 10000 |
| maxSize | 50000 |

**For Property Type:**
| Key | Value |
|-----|-------|
| propertyType | office_space |

**For Specifications:**
| Key | Value |
|-----|-------|
| specifications | {"parking":"Yes"} |

**For Combined:**
| Key | Value |
|-----|-------|
| propertyType | office_space |
| minPrice | 500000 |
| maxPrice | 5000000 |
| minSize | 5000 |

---

## 📋 All Query Parameter Options

| Parameter | Type | Example | Description |
|-----------|------|---------|-------------|
| `keyword` | string | "office" | Search in title, city, state, district |
| `propertyType` | string | "office_space" | office_space, commercial_land, industrial_land, agriculture, warehouse |
| `minPrice` | number | 500000 | Minimum price in rupees |
| `maxPrice` | number | 5000000 | Maximum price in rupees |
| `minSize` | number | 10000 | Minimum size in sqft |
| `maxSize` | number | 50000 | Maximum size in sqft |
| `location` | string | "Ahmedabad" | Search in address, state, district |
| `specifications` | JSON | {"parking":"Yes"} | Filter by any specification field |

---

## 🎯 Real-World Examples

### Example 1: Find Affordable Small Offices
```
/api/property/search/query?propertyType=office_space&minPrice=500000&maxPrice=2000000&minSize=1000&maxSize=10000
```

### Example 2: Premium Office Spaces with Parking
```
/api/property/search/query?propertyType=office_space&minPrice=2000000&minSize=20000&specifications={"parking":"Yes"}
```

### Example 3: Industrial Land in Specific Area
```
/api/property/search/query?propertyType=industrial_land&location=Ahmedabad&minSize=50000
```

### Example 4: Agriculture Property with Water Supply
```
/api/property/search/query?propertyType=agriculture&specifications={"water":"Yes"}
```

### Example 5: Commercial Land Under Budget
```
/api/property/search/query?propertyType=commercial_land&maxPrice=10000000&minSize=10000&maxSize=100000
```

---

## 📊 Understanding the Response

Every search returns:
```json
{
  "count": 3,                    // Number of results
  "filters": {                   // Filters you applied
    "keyword": null,
    "propertyType": "office_space",
    "priceRange": { "minPrice": "500000", "maxPrice": "5000000" },
    "sizeRange": { "minSize": "5000", "maxSize": "100000" },
    "location": null,
    "specifications": null
  },
  "properties": [                // Your results
    { ... property details ... }
  ]
}
```

---

## 🔧 Troubleshooting

**Q: No results returned?**
A: Check `/test/filters` to see what data exists. You might need to:
1. Add properties to database
2. Make sure properties are `status: "approved"`
3. Check specifications structure matches your filter

**Q: Property Type filter not working?**
A: Use exact values:
- ✅ `office_space` (correct)
- ❌ `Office Space` (wrong - case matters)
- ❌ `office` (wrong - incomplete)

**Q: Size filter returns nothing?**
A: Ensure properties have one of these in `specifications`:
- `size`
- `builtUpArea`
- `totalArea`
- `plotArea`

**Q: Specifications filter not working?**
A: Format must be valid JSON: `{"fieldname":"value"}`
Not: `{fieldname: value}` or `fieldname:value`

---

## 🎓 Common Queries

### Marketing/Sales Looking For
```
/api/property/search/query?propertyType=office_space&minPrice=1000000&maxPrice=10000000
```

### Investors Looking For Large Land
```
/api/property/search/query?propertyType=commercial_land&minSize=100000&maxSize=500000
```

### Budget-Conscious Small Business
```
/api/property/search/query?propertyType=office_space&maxPrice=2000000&maxSize=20000
```

### Industrial Tenant with Specific Needs
```
/api/property/search/query?propertyType=industrial_land&specifications={"power":"3phase","water":"Available"}
```

---

## ✅ Testing Checklist

Run these to verify everything works:

- [ ] `GET /test/filters` - Shows available options
- [ ] `GET /search/query?propertyType=office_space` - Property type works
- [ ] `GET /search/query?minSize=5000&maxSize=50000` - Size works
- [ ] `GET /search/query?specifications={"parking":"Yes"}` - Specifications work
- [ ] `GET /search/query?propertyType=office_space&minPrice=500000&maxPrice=5000000` - Combined works
- [ ] Try with no parameters - Should return all approved properties

---

## 🎉 You're Ready!

Start using the enhanced search API:
- ✅ Filter by property type
- ✅ Filter by size range
- ✅ Filter by amenities/specifications
- ✅ Combine multiple filters
- ✅ View applied filters in response

Happy searching!

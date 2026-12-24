# 🎯 API Quick Reference Card

## 📍 Base URL
```
http://localhost:5000/api/property
```

---

## 🔍 Search Endpoint
### Route: `GET /search/query`

### Query Parameters:
```
keyword=VALUE              # Search in title, city, state, district
propertyType=VALUE       # office_space, commercial_land, industrial_land, agriculture, warehouse
minPrice=NUMBER          # Minimum price in rupees
maxPrice=NUMBER          # Maximum price in rupees
minSize=NUMBER           # Minimum size in sqft
maxSize=NUMBER           # Maximum size in sqft
location=VALUE           # Search in full address, state, district
specifications=JSON      # {"key":"value"} format
```

---

## 🧪 Test Endpoint
### Route: `GET /test/filters`
Returns: Available property types, sample data, test queries

---

## 📋 Search Examples

### Single Parameter
```
/search/query?propertyType=office_space
/search/query?minSize=5000&maxSize=50000
/search/query?minPrice=500000&maxPrice=5000000
/search/query?specifications={"parking":"Yes"}
```

### Multiple Parameters
```
/search/query?propertyType=office_space&minSize=10000&maxPrice=5000000
/search/query?keyword=premium&minPrice=1000000&specifications={"parking":"Yes"}
/search/query?propertyType=warehouse&minSize=100000&specifications={"loadingDock":"Yes"}
```

---

## 🎯 PropertyType Values
- `office_space` - Office spaces
- `commercial_land` - Commercial land
- `industrial_land` - Industrial land
- `agriculture` - Agricultural property
- `warehouse` - Warehouse facilities

---

## 📊 Response Format
```json
{
  "count": NUMBER,
  "filters": { /* applied filters */ },
  "properties": [ /* results */ ]
}
```

---

## 🔧 Common Filters

| Use Case | Query |
|----------|-------|
| Find all office spaces | `?propertyType=office_space` |
| 5000-50000 sqft | `?minSize=5000&maxSize=50000` |
| Under 5 million | `?maxPrice=5000000` |
| With parking | `?specifications={"parking":"Yes"}` |
| Industrial 3-phase power | `?propertyType=industrial_land&specifications={"power":"3phase"}` |
| Premium offices | `?propertyType=office_space&minPrice=2000000&minSize=20000` |

---

## ✅ Test These First

```bash
# 1. Check available options
curl http://localhost:5000/api/property/test/filters

# 2. Test property type
curl "http://localhost:5000/api/property/search/query?propertyType=office_space"

# 3. Test size filter
curl "http://localhost:5000/api/property/search/query?minSize=10000&maxSize=50000"

# 4. Test specifications
curl "http://localhost:5000/api/property/search/query?specifications=%7B%22parking%22:%22Yes%22%7D"

# 5. Test combined
curl "http://localhost:5000/api/property/search/query?propertyType=office_space&minPrice=500000&maxPrice=5000000"
```

---

## 📌 Important Notes

✅ PropertyType values are **case-sensitive**
✅ Size is in **square feet**  
✅ Price is in **rupees**
✅ Specifications use **JSON format**
✅ All filters are **optional**
✅ All filters can be **combined**
✅ Results include **applied filters**

---

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| No results | Check `/test/filters` to see available data |
| Property type not matching | Use exact values: `office_space` not `Office Space` |
| Size filter not working | Ensure properties have size/builtUpArea/totalArea in specifications |
| Specifications not filtering | Ensure valid JSON format and correct field names |
| Want all properties | Use `/search/query` with no parameters |

---

## 📚 Documentation Files

```
📄 QUICK_START.md                          - 5-min guide
📄 API_DOCUMENTATION.md                    - Complete reference
📄 API_TEST_EXAMPLES.md                    - Testing guide
📄 COMPLETE_IMPLEMENTATION_REFERENCE.md    - Full details
📄 PROPERTY_DATA_EXAMPLES.md               - Data structures
📄 FINAL_SUMMARY.md                        - Project summary
📄 API_QUICK_REFERENCE_CARD.md            - This file
```

---

**Ready to Test?** Start with: `GET /search/query?propertyType=office_space`

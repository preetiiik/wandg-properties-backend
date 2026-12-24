# WandG Properties API Documentation

## 📊 Complete API Reference

### Base URL
```
http://localhost:5000/api/property
http://localhost:5000/api/auth
```

---

## 🔐 Authentication Endpoints

### 1. Register User
- **Method:** POST
- **Endpoint:** `/api/auth/register`
- **Auth Required:** No
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:**
```json
{
  "_id": "user_id_here",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "jwt_token_here"
}
```

### 2. Login User
- **Method:** POST
- **Endpoint:** `/api/auth/login`
- **Auth Required:** No
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:** (Same as Register)

---

## 🏠 Property Endpoints

### Public Routes (No Auth Required)

#### 1. Get All Approved Properties
- **Method:** GET
- **Endpoint:** `/api/property/`
- **Auth Required:** No
- **Response:**
```json
[
  {
    "_id": "property_id",
    "propertyType": "residential",
    "basicDetails": {
      "title": "3BHK Apartment",
      "listingType": "sale",
      "propertyStatus": "available"
    },
    "location": { ... },
    "pricing": { ... },
    "images": [ ... ],
    "status": "approved",
    "user": { "_id": "...", "name": "...", "email": "..." }
  }
]
```

#### 2. Search Properties (Enhanced with Size & Specifications Filters)
- **Method:** GET
- **Endpoint:** `/api/property/search/query`
- **Auth Required:** No
- **Query Parameters:**
  - `keyword` (optional) - Search in title, city, state, district
  - `propertyType` (optional) - office_space|commercial_land|industrial_land|agriculture|warehouse
  - `minPrice` (optional) - Minimum price in rupees
  - `maxPrice` (optional) - Maximum price in rupees
  - `location` (optional) - Search in full address, state, or district
  - `minSize` (optional) - Minimum size in sqft (searches in size, builtUpArea, totalArea, plotArea)
  - `maxSize` (optional) - Maximum size in sqft
  - `specifications` (optional) - JSON filter for specific amenities/features (URL encoded)

**Example Requests:**
```
# Basic search
/api/property/search/query?keyword=office&propertyType=office_space

# Search with price range
/api/property/search/query?minPrice=100000&maxPrice=5000000

# Search with size filter
/api/property/search/query?minSize=10000&maxSize=50000

# Search with specifications (must be URL encoded)
/api/property/search/query?specifications={"amenity":"Parking","power":"Yes"}

# Combined filters
/api/property/search/query?propertyType=office_space&minPrice=100000&maxPrice=5000000&minSize=5000&maxSize=100000&specifications={"parking":"Yes"}
```

**Response:**
```json
{
  "count": 5,
  "filters": {
    "keyword": null,
    "propertyType": "office_space",
    "priceRange": { "minPrice": "100000", "maxPrice": "5000000" },
    "sizeRange": { "minSize": "5000", "maxSize": "100000" },
    "location": null,
    "specifications": null
  },
  "properties": [
    {
      "_id": "...",
      "propertyType": "office_space",
      "basicDetails": { ... },
      "location": { ... },
      "pricing": { "price": 2500000 },
      "specifications": { "size": 50000, "parking": "Yes" },
      "images": [ ... ]
    }
  ]
}
```

#### 2.1. Test Filters API (Get Available Filters)
- **Method:** GET
- **Endpoint:** `/api/property/test/filters`
- **Auth Required:** No
- **Description:** Returns available property types, sample properties, and example filter queries
- **Response:**
```json
{
  "message": "Filter Test Results",
  "totalProperties": 15,
  "availablePropertyTypes": ["office_space", "commercial_land", "industrial_land"],
  "sampleProperties": [ ... ],
  "sampleSpecifications": [ ... ],
  "testQueries": {
    "propertyType": "/api/property/search/query?propertyType=office_space",
    "size": "/api/property/search/query?minSize=10000&maxSize=50000",
    "specifications": "/api/property/search/query?specifications={\"amenity\":\"Parking\"}",
    "combined": "/api/property/search/query?propertyType=office_space&minPrice=100000&maxPrice=5000000&minSize=5000"
  }
}
```

#### 3. Get Property by ID
- **Method:** GET
- **Endpoint:** `/api/property/property/:id`
- **Auth Required:** No
- **Response:**
```json
{
  "_id": "property_id",
  "propertyType": "residential",
  "basicDetails": { ... },
  "location": { ... },
  "pricing": { ... },
  "specifications": { ... },
  "images": [ ... ],
  "status": "approved",
  "user": { ... },
  "createdAt": "...",
  "updatedAt": "..."
}
```

---

### User Routes (Auth Required)

#### 1. Add Property (with Images)
- **Method:** POST
- **Endpoint:** `/api/property/add`
- **Auth Required:** Yes (Bearer Token)
- **Content-Type:** `multipart/form-data`
- **Body Fields:**
  - `propertyType` (text) - residential|commercial|industrial|agriculture|warehouse
  - `basicDetails` (JSON string)
  - `location` (JSON string)
  - `pricing` (JSON string)
  - `specifications` (JSON string)
  - `images` (files) - Up to 10 images

**Sample Form Data:**
```
propertyType: commercial
basicDetails: {"title":"Office Space","listingType":"rent","propertyStatus":"available"}
location: {"state":"Gujarat","district":"Ahmedabad","taluka":"Bodakdev","fullAddress":"123 ABC Plaza"}
pricing: {"price":50000,"description":"Monthly rent"}
specifications: {"floor":"5th","washrooms":2,"parking":"Available"}
images: [file1.jpg, file2.jpg]
```

- **Response:** Property object with status "pending"

#### 2. Get My Properties
- **Method:** GET
- **Endpoint:** `/api/property/my-properties`
- **Auth Required:** Yes
- **Response:** Array of all user's properties

#### 3. Update Property
- **Method:** PUT
- **Endpoint:** `/api/property/update/:id`
- **Auth Required:** Yes (Must be owner or admin)
- **Content-Type:** `multipart/form-data`
- **Body:** Same as Add Property (all fields optional)
- **Response:** Updated property object

#### 4. Delete Property
- **Method:** DELETE
- **Endpoint:** `/api/property/delete/:id`
- **Auth Required:** Yes (Must be owner or admin)
- **Response:**
```json
{
  "message": "Property deleted successfully"
}
```

---

### Admin Routes (Auth Required + Admin Role)

#### 1. Get All Properties (Admin)
- **Method:** GET
- **Endpoint:** `/api/property/admin/all?status=pending&propertyType=residential&minPrice=1000000&maxPrice=10000000`
- **Auth Required:** Yes + Admin Role
- **Query Parameters:**
  - `status` (optional) - pending|approved|rejected
  - `propertyType` (optional)
  - `minPrice` (optional)
  - `maxPrice` (optional)
- **Response:** All properties matching filters (all statuses)

#### 2. Get Pending Properties
- **Method:** GET
- **Endpoint:** `/api/property/admin/pending`
- **Auth Required:** Yes + Admin Role
- **Response:** Array of pending properties

#### 3. Approve Property
- **Method:** PUT
- **Endpoint:** `/api/property/admin/approve/:id`
- **Auth Required:** Yes + Admin Role
- **Body:** Empty JSON object `{}`
- **Response:**
```json
{
  "message": "Property approved successfully"
}
```

#### 4. Reject Property
- **Method:** PUT
- **Endpoint:** `/api/property/admin/reject/:id`
- **Auth Required:** Yes + Admin Role
- **Body:** (Optional)
```json
{
  "reason": "Property does not meet standards"
}
```
- **Response:**
```json
{
  "message": "Property rejected"
}
```

---

## 📋 Data Models

### Property Schema
```json
{
  "_id": "ObjectId",
  "user": "User ID (Reference)",
  "propertyType": "residential|commercial|industrial|agriculture|warehouse",
  "basicDetails": {
    "title": "String",
    "listingType": "sale|rent",
    "propertyStatus": "available|sold|under_construction"
  },
  "location": {
    "state": "String",
    "district": "String",
    "taluka": "String",
    "village": "String",
    "landmark": "String",
    "hissa": "String",
    "hobli": "String",
    "plotNo": "String",
    "area": "String",
    "fullAddress": "String"
  },
  "pricing": {
    "price": "Number",
    "description": "String"
  },
  "specifications": "Object (Dynamic)",
  "images": ["String (Image URLs)"],
  "status": "pending|approved|rejected",
  "createdAt": "DateTime",
  "updatedAt": "DateTime"
}
```

### User Schema
```json
{
  "_id": "ObjectId",
  "name": "String",
  "email": "String (Unique)",
  "password": "String (Hashed)",
  "role": "user|admin (default: user)",
  "createdAt": "DateTime",
  "updatedAt": "DateTime"
}
```

---

## 🔑 Authorization

### Token Usage
Include JWT token in Authorization header:
```
Authorization: Bearer <jwt_token>
```

### User Roles
- **user** - Can add, update, delete own properties
- **admin** - Can access admin endpoints and manage all properties

---

## ❌ Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error",
  "details": { ... }
}
```

### 401 Unauthorized
```json
{
  "message": "No token OR Not authorized"
}
```

### 403 Forbidden
```json
{
  "message": "Not authorized to update/delete this property"
}
```

### 404 Not Found
```json
{
  "message": "Property not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Error message here"
}
```

---

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"pass123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"pass123"}'
```

### Get All Properties
```bash
curl http://localhost:5000/api/property/
```

### Search Properties
```bash
curl "http://localhost:5000/api/property/search/query?keyword=apartment&propertyType=residential"
```

### Add Property (with images)
```bash
curl -X POST http://localhost:5000/api/property/add \
  -H "Authorization: Bearer <token>" \
  -F "propertyType=residential" \
  -F "basicDetails={\"title\":\"Test\"}" \
  -F "images=@path/to/image.jpg"
```

### Get My Properties
```bash
curl -H "Authorization: Bearer <token>" \
  http://localhost:5000/api/property/my-properties
```

### Update Property
```bash
curl -X PUT http://localhost:5000/api/property/update/<id> \
  -H "Authorization: Bearer <token>" \
  -F "basicDetails={\"title\":\"Updated Title\"}"
```

### Delete Property
```bash
curl -X DELETE http://localhost:5000/api/property/delete/<id> \
  -H "Authorization: Bearer <token>"
```

---

## 📱 Environment Variables (.env)

```
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/database
JWT_SECRET=your_jwt_secret_key_here
CLOUD_NAME=your_cloudinary_cloud_name (optional)
CLOUD_API_KEY=your_cloudinary_api_key (optional)
CLOUD_API_SECRET=your_cloudinary_api_secret (optional)
```

---

## ✅ Summary of Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Register new user |
| POST | /api/auth/login | No | Login user |
| GET | /api/property/ | No | Get all approved properties |
| GET | /api/property/search/query | No | Search properties |
| GET | /api/property/property/:id | No | Get single property |
| POST | /api/property/add | Yes | Add new property |
| GET | /api/property/my-properties | Yes | Get user's properties |
| PUT | /api/property/update/:id | Yes | Update property |
| DELETE | /api/property/delete/:id | Yes | Delete property |
| GET | /api/property/admin/all | Yes+Admin | Get all properties |
| GET | /api/property/admin/pending | Yes+Admin | Get pending properties |
| PUT | /api/property/admin/approve/:id | Yes+Admin | Approve property |
| PUT | /api/property/admin/reject/:id | Yes+Admin | Reject property |

---

## 🚀 Getting Started

1. Register a user account
2. Login to get JWT token
3. Add properties with images
4. View published properties
5. Search and filter properties
6. Admin can approve/reject properties
# TechNova Digital Agency - API Documentation

## Base URL

```
http://localhost:5000/api
```

## Response Format

All API responses follow this structure:

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

---

## Endpoints

### 1. Get All Clients

Retrieve a list of all clients.

**Endpoint:** `GET /api/clients`

**Query Parameters:**
- `search` (optional) - Search term to filter clients

**Request Example:**
```bash
GET http://localhost:5000/api/clients
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "1",
      "name": "John Smith",
      "email": "john.smith@example.com",
      "company": "Tech Solutions Inc",
      "service": "Web Development",
      "createdAt": "2024-01-15T00:00:00.000Z"
    },
    {
      "id": "2",
      "name": "Sarah Johnson",
      "email": "sarah.j@example.com",
      "company": "Marketing Pro",
      "service": "Digital Marketing",
      "createdAt": "2024-02-20T00:00:00.000Z"
    }
  ]
}
```

---

### 2. Search Clients

Search for clients by name, email, company, or service.

**Endpoint:** `GET /api/clients?search={term}`

**Query Parameters:**
- `search` (required) - Search term

**Request Example:**
```bash
GET http://localhost:5000/api/clients?search=john
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": "1",
      "name": "John Smith",
      "email": "john.smith@example.com",
      "company": "Tech Solutions Inc",
      "service": "Web Development",
      "createdAt": "2024-01-15T00:00:00.000Z"
    }
  ]
}
```

---

### 3. Get Single Client

Retrieve a specific client by ID.

**Endpoint:** `GET /api/clients/:id`

**URL Parameters:**
- `id` (required) - Client ID

**Request Example:**
```bash
GET http://localhost:5000/api/clients/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "John Smith",
    "email": "john.smith@example.com",
    "company": "Tech Solutions Inc",
    "service": "Web Development",
    "createdAt": "2024-01-15T00:00:00.000Z"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Client not found"
}
```

---

### 4. Create Client

Add a new client to the system.

**Endpoint:** `POST /api/clients`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Michael Brown",
  "email": "michael@example.com",
  "company": "Design Studio",
  "service": "UI/UX Design"
}
```

**Validation Rules:**
- `name`: Required, string
- `email`: Required, valid email format
- `company`: Required, string
- `service`: Required, string

**Request Example:**
```bash
POST http://localhost:5000/api/clients
Content-Type: application/json

{
  "name": "Michael Brown",
  "email": "michael@example.com",
  "company": "Design Studio",
  "service": "UI/UX Design"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Client created successfully",
  "data": {
    "id": "4",
    "name": "Michael Brown",
    "email": "michael@example.com",
    "company": "Design Studio",
    "service": "UI/UX Design",
    "createdAt": "2024-06-02T00:00:00.000Z"
  }
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

**Response (400 Bad Request - Invalid Email):**
```json
{
  "success": false,
  "message": "Please provide a valid email address"
}
```

---

### 5. Update Client

Update an existing client's information.

**Endpoint:** `PUT /api/clients/:id`

**URL Parameters:**
- `id` (required) - Client ID

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Smith Updated",
  "email": "john.updated@example.com",
  "company": "Tech Solutions Inc",
  "service": "Mobile App Development"
}
```

**Validation Rules:**
- `name`: Required, string
- `email`: Required, valid email format
- `company`: Required, string
- `service`: Required, string

**Request Example:**
```bash
PUT http://localhost:5000/api/clients/1
Content-Type: application/json

{
  "name": "John Smith Updated",
  "email": "john.updated@example.com",
  "company": "Tech Solutions Inc",
  "service": "Mobile App Development"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Client updated successfully",
  "data": {
    "id": "1",
    "name": "John Smith Updated",
    "email": "john.updated@example.com",
    "company": "Tech Solutions Inc",
    "service": "Mobile App Development",
    "createdAt": "2024-01-15T00:00:00.000Z"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Client not found"
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

---

### 6. Delete Client

Remove a client from the system.

**Endpoint:** `DELETE /api/clients/:id`

**URL Parameters:**
- `id` (required) - Client ID

**Request Example:**
```bash
DELETE http://localhost:5000/api/clients/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Client deleted successfully"
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Client not found"
}
```

---

## Data Model

### Client Object

```typescript
{
  id: string,           // Unique identifier (auto-generated)
  name: string,         // Client full name
  email: string,        // Client email (must be valid format)
  company: string,      // Company name
  service: string,      // Selected service
  createdAt: Date       // Timestamp (auto-generated)
}
```

### Available Services

- Web Development
- Mobile App Development
- UI/UX Design
- Digital Marketing

---

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success - Request completed successfully |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input or validation error |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server-side error |

---

## Testing with cURL

### Get All Clients
```bash
curl http://localhost:5000/api/clients
```

### Search Clients
```bash
curl "http://localhost:5000/api/clients?search=john"
```

### Get Single Client
```bash
curl http://localhost:5000/api/clients/1
```

### Create Client
```bash
curl -X POST http://localhost:5000/api/clients \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","company":"Test Co","service":"Web Development"}'
```

### Update Client
```bash
curl -X PUT http://localhost:5000/api/clients/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name","email":"updated@example.com","company":"Updated Co","service":"UI/UX Design"}'
```

### Delete Client
```bash
curl -X DELETE http://localhost:5000/api/clients/1
```

---

## Testing with Postman

1. **Import Collection:**
   - Create new collection "TechNova API"
   - Set base URL variable: `{{base_url}}` = `http://localhost:5000/api`

2. **Create Requests:**
   - Add requests for each endpoint
   - Set appropriate HTTP methods
   - Add request bodies for POST/PUT
   - Test with different scenarios

3. **Test Scenarios:**
   - Valid data
   - Missing required fields
   - Invalid email format
   - Non-existent IDs
   - Search functionality

---

## Rate Limiting

Currently, there is no rate limiting implemented. For production use, consider implementing:
- Request throttling
- API key authentication
- Rate limit per IP/user

---

## CORS Configuration

CORS is enabled for all origins in development. For production:

```javascript
// Recommended production CORS setup
app.use(cors({
  origin: 'https://yourdomain.com',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
```

---

## Future Enhancements

- [ ] Authentication & Authorization
- [ ] Pagination for large datasets
- [ ] Advanced filtering options
- [ ] Bulk operations
- [ ] File upload support
- [ ] Rate limiting
- [ ] API versioning
- [ ] Detailed logging
- [ ] Request validation middleware
- [ ] Database integration (MongoDB)

---

## Support

For issues or questions:
- Check server logs in terminal
- Verify request format
- Ensure all required fields are provided
- Check network connectivity
- Verify server is running on correct port

---

**API Version:** 1.0.0  
**Last Updated:** June 2, 2026

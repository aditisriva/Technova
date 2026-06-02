# TechNova Backend - MongoDB Integration

## Database Connection

The backend is now connected to MongoDB Atlas using Mongoose.

### MongoDB Details
- **Database**: technova
- **Cluster**: recycle.vmqcnvy.mongodb.net
- **Connection**: Configured in `.env` file

## Setup Instructions

### 1. Environment Variables
The `.env` file is already configured with your MongoDB URI:
```
PORT=5000
MONGO_URI=mongodb+srv://aditisriva07:AditiSri123@recycle.vmqcnvy.mongodb.net/technova?retryWrites=true&w=majority
```

### 2. Install Dependencies
```bash
cd backend
npm install
```

### 3. Seed Database (Optional)
Add sample data to your MongoDB:
```bash
npm run seed
```

### 4. Start Server
Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

All endpoints remain the same:

### GET /api/clients
Get all clients or search clients
- Query params: `?search=keyword`

### GET /api/clients/:id
Get single client by ID

### POST /api/clients
Create new client
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "company": "Tech Corp",
  "service": "Web Development"
}
```

### PUT /api/clients/:id
Update existing client
```json
{
  "name": "John Doe Updated",
  "email": "john@example.com",
  "company": "Tech Corp",
  "service": "UI/UX Design"
}
```

### DELETE /api/clients/:id
Delete client

## Client Schema

```javascript
{
  name: String (required),
  email: String (required, unique, validated),
  company: String (required),
  service: String (required, enum: [
    'Web Development',
    'Mobile App Development', 
    'UI/UX Design',
    'Digital Marketing'
  ]),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## Features

✅ MongoDB Atlas connection
✅ Mongoose ODM for data modeling
✅ Data validation and sanitization
✅ Email uniqueness check
✅ Text search across multiple fields
✅ Sorted by creation date (newest first)
✅ Error handling and validation messages
✅ Timestamps (createdAt, updatedAt)

## Notes

- The `.env` file contains sensitive credentials and is already in `.gitignore`
- The old in-memory storage has been completely replaced with MongoDB
- All CRUD operations now work with the real database
- Client IDs are now MongoDB ObjectIDs instead of sequential numbers

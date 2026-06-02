# Contact Form API Documentation

## Overview
The contact form now saves all submissions to MongoDB in a `contacts` collection.

## Database Collection: `contacts`

### Document Structure
```json
{
  "_id": "ObjectId",
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I would like to discuss a web development project...",
  "status": "new",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z",
  "__v": 0
}
```

### Status Values
- `new` - New unread message (default)
- `read` - Message has been read
- `replied` - Reply sent to customer
- `archived` - Archived message

## API Endpoints

### 1. Submit Contact Form
**POST** `/api/contacts`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I would like to discuss a web development project..."
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Thank you! Your message has been sent successfully. We will get back to you soon.",
  "data": {
    "_id": "65a1f29b740c6239fa790ce39",
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Project Inquiry",
    "message": "I would like to discuss...",
    "status": "new",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

### 2. Get All Contact Messages
**GET** `/api/contacts`

**Query Parameters:**
- `search` - Search across name, email, subject, message
- `status` - Filter by status (new, read, replied, archived)

**Example:**
```
GET /api/contacts?status=new
GET /api/contacts?search=john
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "65a1f29b740c6239fa790ce39",
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Project Inquiry",
      "message": "Message text...",
      "status": "new",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### 3. Get Single Contact Message
**GET** `/api/contacts/:id`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "65a1f29b740c6239fa790ce39",
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Project Inquiry",
    "message": "Message text...",
    "status": "new",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 4. Update Contact Status
**PUT** `/api/contacts/:id`

**Request Body:**
```json
{
  "status": "read"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Status updated successfully",
  "data": {
    "_id": "65a1f29b740c6239fa790ce39",
    "name": "John Doe",
    "status": "read",
    ...
  }
}
```

### 5. Delete Contact Message
**DELETE** `/api/contacts/:id`

**Success Response (200):**
```json
{
  "success": true,
  "message": "Contact message deleted successfully"
}
```

## Validation Rules

### Required Fields
- `name` - Required
- `email` - Required, must be valid email format
- `subject` - Required
- `message` - Required, minimum 10 characters

### Email Format
- Must match regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

## Frontend Integration

The contact form on the frontend now:
1. Validates all fields client-side
2. Submits to `POST /api/contacts`
3. Shows success message on successful submission
4. Shows error message if submission fails
5. Clears form after successful submission

## Testing the Contact Form

### 1. Start Backend
```bash
cd backend
npm start
```

### 2. Start Frontend
```bash
cd frontend
npm start
```

### 3. Submit a Message
1. Go to http://localhost:3000/contact
2. Fill out the form
3. Click "Send Message"
4. Check MongoDB Atlas → technova → contacts collection

### 4. View Submissions in MongoDB
Login to MongoDB Atlas:
- Go to https://cloud.mongodb.com
- Browse Collections → technova → contacts
- You'll see all submitted messages

## Example curl Commands

### Submit Contact Form
```bash
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Project Inquiry",
    "message": "I would like to discuss a web development project with your team."
  }'
```

### Get All Messages
```bash
curl http://localhost:5000/api/contacts
```

### Get New Messages Only
```bash
curl http://localhost:5000/api/contacts?status=new
```

### Search Messages
```bash
curl http://localhost:5000/api/contacts?search=john
```

### Update Status
```bash
curl -X PUT http://localhost:5000/api/contacts/65a1f29b740c6239fa790ce39 \
  -H "Content-Type: application/json" \
  -d '{"status": "read"}'
```

### Delete Message
```bash
curl -X DELETE http://localhost:5000/api/contacts/65a1f29b740c6239fa790ce39
```

## Future Enhancements

Possible additions:
- Email notifications when form is submitted
- Admin dashboard to view/manage messages
- Reply functionality
- File attachments
- Spam protection (reCAPTCHA)
- Rate limiting

## Summary

✅ Contact form now saves to MongoDB
✅ All submissions stored in `contacts` collection
✅ Status tracking (new, read, replied, archived)
✅ Full CRUD operations available
✅ Search and filter functionality
✅ Form validation on both frontend and backend
✅ Error handling and user feedback

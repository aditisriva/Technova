# TechNova Digital Agency

A complete full-stack web application built with React.js, Node.js, and Express.js featuring a modern digital agency website with a fully functional client management dashboard.

## 🚀 Features

### Frontend
- **React.js** - Modern component-based architecture
- **React Router** - Client-side routing
- **Pure CSS** - Custom responsive design (no frameworks)
- **Axios** - HTTP client for API communication

### Backend
- **Node.js & Express.js** - RESTful API server
- **MVC Architecture** - Clean, organized code structure
- **In-memory Storage** - Easy to migrate to MongoDB later
- **CORS Enabled** - Cross-origin resource sharing

### Pages
1. **Home** - Hero section, services, statistics, testimonials, CTA
2. **About Us** - Company overview, mission, vision, team
3. **Services** - Web development, mobile apps, UI/UX, digital marketing
4. **Contact** - Contact form with validation
5. **Privacy Policy** - Professional privacy policy content
6. **Dashboard** - Complete client management system with CRUD operations

### Dashboard Features
- ✅ Add new clients
- ✅ View all clients
- ✅ Edit existing clients
- ✅ Delete clients
- ✅ Search/filter clients
- ✅ Form validation
- ✅ Loading states
- ✅ Error handling
- ✅ Success messages
- ✅ Responsive design

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## 🛠️ Installation

### 1. Clone or Download the Project

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd frontend
npm install
```

## 🚀 Running the Application

### Option 1: Run Both Servers Separately

**Terminal 1 - Start Backend Server:**
```bash
cd backend
npm start
```
Backend will run on: http://localhost:5000

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm start
```
Frontend will run on: http://localhost:3000

### Option 2: Run Both Servers Concurrently (Recommended)

From the root directory:
```bash
npm install
npm run dev-all
```

## 📁 Project Structure

```
technova-digital-agency/
│
├── backend/
│   ├── controllers/
│   │   └── clientController.js      # Client business logic
│   ├── models/
│   │   └── clientModel.js           # Data management (in-memory)
│   ├── routes/
│   │   └── clientRoutes.js          # API routes
│   ├── server.js                    # Express server setup
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Navbar.css
│   │   │   ├── Footer.js
│   │   │   └── Footer.css
│   │   ├── pages/
│   │   │   ├── Home.js & Home.css
│   │   │   ├── About.js & About.css
│   │   │   ├── Services.js & Services.css
│   │   │   ├── Contact.js & Contact.css
│   │   │   ├── Privacy.js & Privacy.css
│   │   │   └── Dashboard.js & Dashboard.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
├── package.json                      # Root package.json
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/clients` | Get all clients or search |
| GET | `/api/clients/:id` | Get single client |
| POST | `/api/clients` | Create new client |
| PUT | `/api/clients/:id` | Update client |
| DELETE | `/api/clients/:id` | Delete client |

### Example API Requests

**Get All Clients:**
```bash
GET http://localhost:5000/api/clients
```

**Search Clients:**
```bash
GET http://localhost:5000/api/clients?search=john
```

**Create Client:**
```bash
POST http://localhost:5000/api/clients
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "company": "Tech Corp",
  "service": "Web Development"
}
```

**Update Client:**
```bash
PUT http://localhost:5000/api/clients/1
Content-Type: application/json

{
  "name": "John Updated",
  "email": "john@example.com",
  "company": "Tech Corp",
  "service": "Mobile App Development"
}
```

**Delete Client:**
```bash
DELETE http://localhost:5000/api/clients/1
```

## 🎨 Design Features

- Modern gradient backgrounds
- Smooth animations and transitions
- Responsive design for all devices
- Professional color scheme
- Accessible UI components
- Clean and intuitive navigation

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## 🔒 Form Validation

### Contact Form
- Name: Required
- Email: Required, valid format
- Subject: Required
- Message: Required, minimum 10 characters

### Dashboard Client Form
- Name: Required
- Email: Required, valid format
- Company: Required
- Service: Required (dropdown selection)

## 🗄️ Data Structure

### Client Object
```javascript
{
  id: String,
  name: String,
  email: String,
  company: String,
  service: String,
  createdAt: Date
}
```

### Available Services
- Web Development
- Mobile App Development
- UI/UX Design
- Digital Marketing

## 🔄 Migration to MongoDB (Future)

The current in-memory storage in `backend/models/clientModel.js` can be easily replaced with MongoDB:

1. Install mongoose: `npm install mongoose`
2. Create MongoDB schema
3. Replace array operations with Mongoose queries
4. Update `clientModel.js` with database operations
5. No changes needed in controllers or routes

## 🎯 Key Features Implemented

✅ Complete CRUD operations  
✅ Real-time search/filter  
✅ Form validation with error messages  
✅ Loading states during API calls  
✅ Success/error notifications  
✅ Responsive modal dialogs  
✅ Professional UI/UX design  
✅ Clean MVC architecture  
✅ RESTful API design  
✅ Error handling  
✅ Proper HTTP status codes  
✅ CORS configuration  

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use:

**Backend:**
```bash
# Change PORT in backend/server.js or set environment variable
PORT=5001 npm start
```

**Frontend:**
```bash
# Change port when prompted by React
# Or set PORT in frontend/package.json scripts
```

### CORS Errors
Make sure the backend is running and CORS is enabled in `backend/server.js`.

### API Connection Failed
- Verify backend server is running on http://localhost:5000
- Check `frontend/src/pages/Dashboard.js` API_URL is correct
- Ensure no firewall is blocking the connection

## 📦 Technologies Used

### Frontend
- React 18.2.0
- React Router DOM 6.20.0
- Axios 1.6.2
- Pure CSS3

### Backend
- Express 4.18.2
- CORS 2.8.5
- Body Parser 1.20.2
- Nodemon 3.0.1 (dev)

## 🌟 Future Enhancements

- [ ] MongoDB integration
- [ ] User authentication
- [ ] File upload functionality
- [ ] Email notifications
- [ ] Advanced filtering and sorting
- [ ] Pagination
- [ ] Export to CSV/PDF
- [ ] Client dashboard access
- [ ] Project management features
- [ ] Invoice generation

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

TechNova Digital Agency Team

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

**Note:** This project uses in-memory storage. All data will be reset when the server restarts. For production use, integrate with MongoDB or another database.

## 🚀 Quick Start Guide

1. **Install dependencies:**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Start the application:**
   ```bash
   # Terminal 1 (Backend)
   cd backend && npm start
   
   # Terminal 2 (Frontend)
   cd frontend && npm start
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

4. **Test the Dashboard:**
   - Navigate to http://localhost:3000/dashboard
   - Try adding, editing, searching, and deleting clients
   - All functionality is fully working!

Enjoy using TechNova Digital Agency! 🎉
#   T e c h n o v a  
 #   T e c h n o v a  
 
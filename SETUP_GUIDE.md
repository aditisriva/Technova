# TechNova Digital Agency - Setup Guide

## Step-by-Step Installation Instructions

### Prerequisites Check

Before you begin, ensure you have the following installed:

1. **Node.js** (version 14 or higher)
   - Check: Open terminal and run `node --version`
   - Download from: https://nodejs.org/

2. **npm** (comes with Node.js)
   - Check: Open terminal and run `npm --version`

---

## Installation Steps

### Step 1: Navigate to Project Directory

Open your terminal/command prompt and navigate to the project folder:

```bash
cd path/to/technova-digital-agency
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

Expected packages installed:
- express
- cors
- body-parser
- nodemon (dev dependency)

### Step 3: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

Expected packages installed:
- react
- react-dom
- react-router-dom
- axios
- react-scripts

This step may take a few minutes as it downloads all React dependencies.

### Step 4: Return to Root Directory

```bash
cd ..
```

### Step 5: Install Root Dependencies (Optional - for concurrent running)

```bash
npm install
```

This installs:
- concurrently (to run both servers simultaneously)

---

## Running the Application

### Method 1: Run Servers Separately (Recommended for Beginners)

**Terminal Window 1 - Backend Server:**

```bash
cd backend
npm start
```

You should see:
```
Server is running on port 5000
```

Keep this terminal open!

**Terminal Window 2 - Frontend Application:**

Open a new terminal window:

```bash
cd frontend
npm start
```

You should see:
```
Compiled successfully!
You can now view technova-frontend in the browser.
Local: http://localhost:3000
```

Your default browser should automatically open to http://localhost:3000

### Method 2: Run Both Servers Concurrently (Advanced)

From the root directory:

```bash
npm run dev-all
```

This will start both backend and frontend servers simultaneously.

---

## Verification Steps

### 1. Check Backend is Running

Open your browser and go to:
```
http://localhost:5000
```

You should see:
```json
{"message":"Welcome to TechNova Digital Agency API"}
```

### 2. Check Frontend is Running

Open your browser and go to:
```
http://localhost:3000
```

You should see the TechNova homepage with navigation.

### 3. Test API Connection

Go to:
```
http://localhost:5000/api/clients
```

You should see JSON data with sample clients.

### 4. Test Dashboard

Navigate to:
```
http://localhost:3000/dashboard
```

You should see:
- Client management dashboard
- Sample clients in the table
- Add New Client button
- Search functionality

Try these actions:
1. ✅ Click "Add New Client" - Modal should open
2. ✅ Fill in the form and submit - Client should be added
3. ✅ Click "Edit" on a client - Modal should open with data
4. ✅ Search for a client - Table should filter
5. ✅ Click "Delete" on a client - Confirmation dialog then removal

---

## Common Issues and Solutions

### Issue 1: "Port 3000 is already in use"

**Solution:**
- Close any application using port 3000
- Or, when prompted, press `Y` to run on a different port

### Issue 2: "Port 5000 is already in use"

**Solution:**
Edit `backend/server.js` line 6:
```javascript
const PORT = process.env.PORT || 5001; // Changed from 5000 to 5001
```

Then update `frontend/src/pages/Dashboard.js` line 5:
```javascript
const API_URL = 'http://localhost:5001/api'; // Changed from 5000 to 5001
```

### Issue 3: "Module not found" errors

**Solution:**
Delete `node_modules` folder and reinstall:

```bash
# For backend
cd backend
rm -rf node_modules
npm install

# For frontend
cd ../frontend
rm -rf node_modules
npm install
```

### Issue 4: Dashboard shows "Failed to fetch clients"

**Checklist:**
1. Is backend server running on port 5000?
2. Check terminal for backend errors
3. Open browser console (F12) and check for CORS errors
4. Verify API_URL in Dashboard.js matches backend port

**Solution:**
```bash
# Restart backend server
cd backend
npm start
```

### Issue 5: Changes not appearing

**Solution:**
- Hard refresh browser: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- Clear browser cache
- Restart development server

---

## Testing the Features

### Homepage
- [x] Hero section displays
- [x] Services grid shows 4 services
- [x] Statistics section visible
- [x] Testimonials showing
- [x] CTA section at bottom

### Navigation
- [x] Click "About Us" - Should navigate
- [x] Click "Services" - Should navigate
- [x] Click "Contact" - Should navigate
- [x] Click "Privacy" - Should navigate
- [x] Click "Dashboard" - Should navigate
- [x] Mobile menu works (resize browser)

### Contact Form
- [x] Leave fields empty and submit - Should show errors
- [x] Enter invalid email - Should show error
- [x] Fill all fields correctly - Should show success message

### Dashboard CRUD Operations

**Create:**
1. Click "Add New Client"
2. Fill in:
   - Name: Test Client
   - Email: test@example.com
   - Company: Test Company
   - Service: Web Development
3. Click "Add Client"
4. Should see success message
5. New client appears in table

**Read:**
1. View all clients in table
2. Check all fields display correctly

**Update:**
1. Click "Edit" on any client
2. Change the name
3. Click "Update Client"
4. Should see success message
5. Changes reflect in table

**Delete:**
1. Click "Delete" on any client
2. Confirm deletion
3. Should see success message
4. Client removed from table

**Search:**
1. Type in search box
2. Table filters in real-time
3. Try searching by:
   - Name
   - Email
   - Company
   - Service

---

## Project Structure Overview

```
technova-digital-agency/
│
├── backend/              # Express.js API Server
│   ├── controllers/      # Business logic
│   ├── models/          # Data management
│   ├── routes/          # API endpoints
│   └── server.js        # Server entry point
│
├── frontend/            # React Application
│   ├── public/          # Static files
│   └── src/
│       ├── components/  # Navbar, Footer
│       ├── pages/       # All pages
│       ├── App.js       # Main app component
│       └── index.js     # App entry point
│
└── package.json         # Root dependencies
```

---

## Development Tips

1. **Keep both terminals open** while developing
2. **Frontend auto-reloads** on file changes
3. **Backend requires restart** after changes (unless using nodemon)
4. **Check browser console** (F12) for frontend errors
5. **Check terminal** for backend errors

---

## Next Steps

After successful setup:

1. ✅ Explore all pages
2. ✅ Test all dashboard features
3. ✅ Try responsive design (resize browser)
4. ✅ Check mobile menu functionality
5. ✅ Test form validations

---

## Getting Help

If you encounter issues:

1. Check the terminal for error messages
2. Check browser console (F12) for errors
3. Verify all dependencies are installed
4. Ensure both servers are running
5. Check port conflicts

---

## Production Deployment (Future)

For production deployment, you'll need to:

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Configure backend to serve static files
3. Set up environment variables
4. Choose a hosting provider (Heroku, Vercel, DigitalOcean, etc.)
5. Set up MongoDB for persistent data storage

---

## Success Confirmation

You're all set when you can:
- ✅ See the homepage at http://localhost:3000
- ✅ Navigate between all pages
- ✅ Open dashboard and see client table
- ✅ Add a new client successfully
- ✅ Edit an existing client
- ✅ Search for clients
- ✅ Delete a client
- ✅ See responsive design on mobile

**Congratulations! Your TechNova Digital Agency application is running successfully! 🎉**

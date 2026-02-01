# Eatoes Admin Dashboard

A simple Admin Dashboard for managing menu items and orders for a restaurant.  
Built as part of the Eatoes internship assignment.

---

## 🚀 Features

### Menu Management
- View menu items
- Search menu items by name or ingredients (debounced search)
- Toggle availability (demo mode)

### Order Management
- View orders
- View ordered items with quantity
- Update order status (Pending, Preparing, Ready, Delivered, Cancelled)

---

## 🛠 Tech Stack

### Frontend
- React
- Axios
- Custom hook (`useDebounce`)

### Backend
- Node.js
- Express.js
- Static in-memory data (no database required)

---

## 📂 Project Structure

eatoes/
├── backend/
├── frontend/
├── images/
└── README.md


---

## 🔧 Prerequisites
- Node.js (v16 or above)
- npm or yarn
- Modern web browser (Chrome / Edge)

---

## ▶️ Installation & Running the Project

### Backend
```bash
cd backend
npm install
node server.js
Backend runs on:
http://localhost:5000

Frontend
cd frontend
npm install
npm start
Frontend runs on:
http://localhost:3000

🔐 Environment Variables
No environment variables are required for this demo version.

The backend currently uses static in-memory data for simplicity.
The architecture is designed so MongoDB can be integrated easily later.

🔌 API Endpoints
Menu APIs
GET /api/menu
Fetch all menu items

GET /api/menu/search?q=paneer
Search menu items by name or ingredients

PATCH /api/menu/:id/availability
Toggle availability (demo mode)

Orders APIs
GET /api/orders
Fetch all orders

PATCH /api/orders/:id/status
Update order status

🌐 Deployment Status

Due to time constraints, the application is not deployed.
The project can be run locally using the provided setup instructions.

The codebase is deployment-ready and can be easily deployed to
Netlify (frontend) and Render (backend) if required.


🧠 Challenges Faced & Solutions
MongoDB connectivity issues
Faced timeout and network issues during MongoDB setup.

Solution: Switched to static in-memory data to ensure stability and clarity.

Search performance
Frequent API calls during typing.

Solution: Implemented a custom useDebounce hook.

State synchronization
Updating order status without refreshing.

Solution: Re-fetch data after status update.

📸 Screenshots
Menu Management

![Menu Page](images/menu.png)


Order Management

![Orders Page](images/orders.png)
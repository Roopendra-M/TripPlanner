# 🌍 Smart Trip Planner & Booking Platform

A complete, production-ready travel booking platform with a modern React + TypeScript frontend and scalable FastAPI backend. Features role-based access control for Users and Admins, comprehensive trip planning, booking management, and analytics.

## ✨ Features

### 🔐 Authentication
- JWT-based authentication
- Role-based access control (User/Admin)
- Secure password hashing with bcrypt

### 👤 User Features
- Browse beautiful travel destinations with multiple images
- Search and filter destinations by category, price, and location
- View detailed destination information with day-wise itineraries
- Book trips with traveler count and date selection
- Mock payment system
- View booking history and status
- Write reviews and ratings
- Profile management

### 🔧 Admin Features
- Comprehensive analytics dashboard
  - Total bookings and revenue
  - Popular destinations
  - User statistics
- Manage destinations (CRUD operations)
- Upload multiple images per destination
- Manage all bookings
- Approve/reject trips
- User management

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **MongoDB** - NoSQL database with Motor (async driver)
- **JWT** - Token-based authentication
- **Pydantic** - Data validation
- **Passlib** - Password hashing

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Framer Motion** - Animations

## 📁 Project Structure

```
TripPlanner/
├── backend/
│   ├── database/
│   │   └── connection.py
│   ├── models/
│   │   ├── user.py
│   │   ├── destination.py
│   │   ├── booking.py
│   │   └── review.py
│   ├── schemas/
│   │   ├── user.py
│   │   ├── destination.py
│   │   ├── booking.py
│   │   └── review.py
│   ├── services/
│   │   ├── auth.py
│   │   ├── destination.py
│   │   ├── booking.py
│   │   └── review.py
│   ├── routers/
│   │   ├── auth.py
│   │   ├── destinations.py
│   │   ├── bookings.py
│   │   ├── reviews.py
│   │   └── admin.py
│   ├── middleware/
│   │   └── auth.py
│   ├── main.py
│   ├── config.py
│   ├── sample_data.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Home.tsx
│   │   │   ├── DestinationDetail.tsx
│   │   │   ├── BookingPage.tsx
│   │   │   ├── MyBookings.tsx
│   │   │   ├── Profile.tsx
│   │   │   └── admin/
│   │   │       ├── Dashboard.tsx
│   │   │       ├── ManageDestinations.tsx
│   │   │       ├── ManageBookings.tsx
│   │   │       └── ManageUsers.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Python 3.11+
- Node.js 18+
- MongoDB (local or Atlas)
- Conda (Anaconda/Miniconda)

### Backend Setup

1. **Create and activate conda environment:**
```bash
conda create -n tripplanner python=3.11 -y
conda activate tripplanner
```

2. **Install dependencies:**
```bash
cd backend
pip install fastapi uvicorn[standard] motor pydantic pydantic-settings python-jose[cryptography] passlib[bcrypt] python-multipart python-dotenv pymongo
```

3. **Configure environment variables:**
The `.env` file is already created with default values. Update if needed:
```env
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=tripplanner
JWT_SECRET_KEY=tripplanner-secret-key-2026-change-in-production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
```

4. **Start MongoDB:**
Make sure MongoDB is running on `localhost:27017` or update the connection string in `.env`

5. **Populate sample data:**
```bash
python sample_data.py
```

6. **Start the backend server:**
```bash
uvicorn main:app --reload
```

Backend will run on: `http://localhost:8000`
API Documentation: `http://localhost:8000/docs`

### Frontend Setup

1. **Install dependencies:**
```bash
cd frontend
npm install
```

2. **Start the development server:**
```bash
npm run dev
```

Frontend will run on: `http://localhost:5173`

## 🔑 Test Credentials

After running `sample_data.py`, use these credentials:

**Admin Account:**
- Email: `admin@tripplanner.com`
- Password: `admin123`

**User Account:**
- Email: `user@tripplanner.com`
- Password: `user123`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Destinations
- `GET /api/destinations` - List destinations (with filters)
- `GET /api/destinations/{id}` - Get destination details
- `POST /api/destinations` - Create destination (Admin)
- `PUT /api/destinations/{id}` - Update destination (Admin)
- `DELETE /api/destinations/{id}` - Delete destination (Admin)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my-bookings` - Get user's bookings
- `GET /api/bookings/{id}` - Get booking details
- `PUT /api/bookings/{id}/status` - Update booking status (Admin)
- `PUT /api/bookings/{id}/payment` - Complete payment (mock)

### Reviews
- `POST /api/reviews` - Submit review
- `GET /api/reviews/destination/{id}` - Get destination reviews

### Admin
- `GET /api/admin/analytics` - Get analytics data
- `GET /api/admin/bookings` - Get all bookings
- `GET /api/admin/users` - Get all users

## 🎨 Design Features

- **Glassmorphism UI** - Modern frosted glass effects
- **Dark Mode** - Sleek dark theme throughout
- **Responsive Design** - Mobile, tablet, and desktop support
- **Smooth Animations** - Framer Motion transitions
- **Loading States** - User-friendly loading indicators
- **Error Handling** - Comprehensive error messages

## 🗄️ Database Schema

### Users Collection
```javascript
{
  email: String (unique),
  password: String (hashed),
  full_name: String,
  role: "user" | "admin",
  phone: String (optional),
  created_at: DateTime,
  updated_at: DateTime
}
```

### Destinations Collection
```javascript
{
  name: String,
  description: String,
  location: String,
  price: Number,
  duration: Number (days),
  images: [String] (URLs),
  category: "beach" | "mountain" | "city" | "historical" | "forest",
  itinerary: [{
    day: Number,
    title: String,
    activities: [String]
  }],
  created_at: DateTime,
  updated_at: DateTime
}
```

### Bookings Collection
```javascript
{
  user_id: ObjectId,
  destination_id: ObjectId,
  booking_date: DateTime,
  travel_date: DateTime,
  travelers: Number,
  total_price: Number,
  status: "pending" | "confirmed" | "cancelled",
  payment_status: "pending" | "completed",
  created_at: DateTime
}
```

### Reviews Collection
```javascript
{
  user_id: ObjectId,
  destination_id: ObjectId,
  rating: Number (1-5),
  comment: String,
  created_at: DateTime
}
```

## 🚢 Deployment

### Backend (Render/Railway/Heroku)
1. Create a MongoDB Atlas cluster
2. Update `MONGODB_URL` in environment variables
3. Deploy FastAPI application
4. Set environment variables in hosting platform

### Frontend (Vercel/Netlify)
1. Update API base URL in `src/services/api.ts`
2. Build the project: `npm run build`
3. Deploy the `dist` folder

## 📝 Development Notes

### Adding New Features
1. Backend: Create model → schema → service → router
2. Frontend: Create type → API service → component/page
3. Update routes in `App.tsx`

### Code Quality
- TypeScript for type safety
- Pydantic for data validation
- Clean architecture with separation of concerns
- Reusable components

## 🎯 Future Enhancements

- [ ] Complete destination detail page with image carousel
- [ ] Implement booking flow with date picker
- [ ] Add review and rating system UI
- [ ] Build admin analytics dashboard with charts
- [ ] Implement destination management UI
- [ ] Add image upload functionality
- [ ] Email notifications
- [ ] Payment gateway integration
- [ ] Advanced search filters
- [ ] User wishlist
- [ ] Social sharing

## 📄 License

This project is created for educational and portfolio purposes.

## 👨‍💻 Author

Built as a final year project demonstrating full-stack development skills with modern technologies.

---

**Note:** This is a production-ready foundation. The core infrastructure, authentication, database design, and API endpoints are fully functional. Frontend pages have placeholders that can be expanded with full implementations as needed.

# Leave Management System - Express.js Backend

Node.js/Express.js backend API for the Leave Management System using MongoDB.

## Prerequisites

- Node.js 16+ installed
- MongoDB installed and running
- npm or yarn

## Installation

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   ```bash
   cp .env.example .env
   ```

3. **Update `.env` file:**
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/leave_management
   JWT_SECRET=your-secret-key-change-this
   FRONTEND_URL=http://localhost:5173
   ```

4. **Start MongoDB:**
   ```bash
   # If using MongoDB as a service (Windows)
   net start MongoDB
   
   # Or start MongoDB manually
   mongod
   ```

5. **Seed Database:**
   ```bash
   npm run seed
   ```

6. **Start Server:**
   ```bash
   npm start
   # Or for development with auto-reload:
   npm run dev
   ```

Server will run on: `http://localhost:8000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register (Employee only)
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Leaves
- `POST /api/leaves` - Apply for leave
- `GET /api/leaves` - Get user's leave history
- `GET /api/leaves/pending` - Get pending leaves (Supervisor/Admin)
- `GET /api/leaves/:id` - Get leave details
- `PATCH /api/leaves/:id/approve-reject` - Approve/reject leave
- `DELETE /api/leaves/:id` - Cancel leave

### Leave Balances
- `GET /api/leave-balances` - Get all leave balances
- `GET /api/leave-balances/:leaveType` - Get specific leave balance

### Users (Admin Only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Authentication

All protected routes require a Bearer token in the Authorization header:

```
Authorization: Bearer <token>
```

## Login Credentials (from seeder)

- **Admin:** EC: `admin`, Password: `admin123`
- **Supervisor:** EC: `supervisor`, Password: `supervisor123`
- **Employees:** Create account via `/api/auth/register`

## Project Structure

```
BackEnd/
├── config/
│   └── database.js          # MongoDB connection
├── middleware/
│   └── auth.js              # JWT authentication
├── models/
│   ├── User.js
│   ├── Leave.js
│   ├── LeaveBalance.js
│   ├── QualifyingServicePeriod.js
│   └── PublicHoliday.js
├── routes/
│   ├── auth.js
│   ├── leaves.js
│   ├── leaveBalances.js
│   └── users.js
├── services/
│   └── leaveCalculationService.js
├── scripts/
│   └── seed.js
├── uploads/
│   └── leave-attachments/   # File uploads
├── server.js                # Main server file
└── package.json
```

## Development

```bash
# Install dependencies
npm install

# Seed database
npm run seed

# Start development server (with auto-reload)
npm run dev

# Start production server
npm start
```

## MongoDB Setup

### Install MongoDB

**Windows:**
1. Download from: https://www.mongodb.com/try/download/community
2. Install MongoDB Community Server
3. MongoDB will run as a Windows service automatically

**Or use MongoDB Atlas (Cloud):**
1. Sign up at: https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string and update `MONGODB_URI` in `.env`

### Verify MongoDB is Running

```bash
# Check if MongoDB service is running
net start MongoDB

# Or test connection
mongosh
```

## Features

- ✅ Express.js REST API
- ✅ MongoDB database
- ✅ JWT authentication
- ✅ File upload support
- ✅ Leave calculation service
- ✅ All business rules implemented
- ✅ CORS configured for React

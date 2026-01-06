# 🚀 Express.js Backend with MongoDB - Start Here

## ✅ Backend Complete!

The backend uses:
- **Express.js (Node.js)**
- **MongoDB** database
- **JWT** authentication
- All features and business logic implemented

## 📋 Prerequisites

1. **Node.js 16+** - Download from https://nodejs.org/
2. **MongoDB** - Download from https://www.mongodb.com/try/download/community
   - Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

## 🚀 Quick Setup

### Step 1: Install Node.js
1. Download: https://nodejs.org/
2. Install (includes npm)
3. Verify: `node -v` and `npm -v`

### Step 2: Install MongoDB

**Option A: Local MongoDB**
1. Download: https://www.mongodb.com/try/download/community
2. Install MongoDB Community Server
3. MongoDB runs as Windows service automatically

**Option B: MongoDB Atlas (Cloud)**
1. Sign up: https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string

### Step 3: Setup Backend

```powershell
cd BackEnd

# Run setup script
.\setup.ps1

# Or manually:
npm install
Copy-Item .env.example .env
# Edit .env file with MongoDB URI

# Start MongoDB (if local)
net start MongoDB

# Seed database (creates Admin & Supervisor)
npm run seed

# Start server
npm start
# Or for development: npm run dev
```

### Step 4: Update Frontend

The frontend **already works**! Just make sure:

```powershell
cd FrontEnd

# Create/update .env.local
@"
VITE_API_URL=http://localhost:8000/api
"@ | Out-File -FilePath .env.local -Encoding utf8

# Start frontend
npm run dev
```

## 🔐 Login Credentials

- **Admin:** EC: `admin`, Password: `admin123`
- **Supervisor:** EC: `supervisor`, Password: `supervisor123`
- **Employees:** Register via Sign Up page

## 📡 API Endpoints

All endpoints are the same:
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/leaves`
- `POST /api/leaves`
- `PATCH /api/leaves/:id/approve-reject`
- `GET /api/leave-balances`
- etc.

## ✨ Features

- ✅ Express.js REST API
- ✅ MongoDB database (NoSQL)
- ✅ JWT authentication
- ✅ File upload support
- ✅ Leave calculation service
- ✅ All business rules implemented
- ✅ CORS configured for React

## 🆘 Troubleshooting

### MongoDB not running
- Start service: `net start MongoDB`
- Or check MongoDB service in Services (services.msc)

### Connection refused
- Check MongoDB is running
- Verify `MONGODB_URI` in `.env`
- Default: `mongodb://127.0.0.1:27017/leave_management`

### Port 8000 already in use
- Change `PORT` in `.env`
- Or kill the process using port 8000

## 📚 Documentation

- `README.md` - Full documentation
- `package.json` - Dependencies

## 🎉 Ready to Go!

Once Node.js and MongoDB are installed, run `.\setup.ps1` and follow the steps!

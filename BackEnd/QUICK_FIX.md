# Quick Fix Guide

## Issues Fixed ✅

1. **PowerShell Script**: Fixed encoding issues with special characters
2. **Dependencies**: Installed mongoose and all required packages

## Next Steps

### 1. Install Dependencies (Already Done!)
```powershell
cd BackEnd
npm install
```

### 2. Create .env File
```powershell
Copy-Item .env.example .env
```

Then edit `.env` and set:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/leave_management
JWT_SECRET=your-secret-key-change-this
FRONTEND_URL=http://localhost:5173
```

### 3. Start MongoDB
```powershell
# If MongoDB is installed as a service:
net start MongoDB

# Or check if it's already running:
Get-Service MongoDB
```

### 4. Seed Database
```powershell
npm run seed
```

### 5. Start Server
```powershell
npm start
```

## If MongoDB is Not Installed

**Option 1: Install MongoDB Locally**
1. Download: https://www.mongodb.com/try/download/community
2. Install MongoDB Community Server
3. It will run as a Windows service automatically

**Option 2: Use MongoDB Atlas (Cloud)**
1. Sign up: https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env` with your Atlas connection string

## Verify Everything Works

After starting the server, you should see:
```
✅ MongoDB Connected: 127.0.0.1
🚀 Server running on http://localhost:8000
📝 API endpoints available at http://localhost:8000/api
🗄️  Database: MongoDB
```

## Troubleshooting

### "Cannot find module 'mongoose'"
- Run: `npm install` in the BackEnd directory

### "MongoDB connection error"
- Make sure MongoDB is running: `net start MongoDB`
- Check MongoDB URI in `.env` file

### Port 8000 already in use
- Change `PORT` in `.env` file
- Or kill the process using port 8000

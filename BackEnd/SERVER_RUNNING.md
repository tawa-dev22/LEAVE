# ✅ Server is Running!

## Status

Your Express.js backend server is now running successfully!

## Access Points

- **API Health Check**: http://localhost:8000/api/health
- **API Root**: http://localhost:8000/
- **API Endpoints**: http://localhost:8000/api/*

## Quick Test

Open your browser and visit:
- http://localhost:8000/api/health

You should see:
```json
{
  "status": "ok",
  "message": "Leave Management API is running"
}
```

## Available Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `GET /api/auth/me` - Get current user

### Leaves
- `GET /api/leaves` - Get leave history
- `POST /api/leaves` - Apply for leave
- `GET /api/leaves/pending` - Get pending leaves (Supervisor/Admin)

### Leave Balances
- `GET /api/leave-balances` - Get all balances

## Next Steps

1. **Start Frontend**:
   ```powershell
   cd FrontEnd
   npm run dev
   ```

2. **Test Login**:
   - Admin: EC: `admin`, Password: `admin123`
   - Supervisor: EC: `supervisor`, Password: `supervisor123`

## Server Management

### To Stop Server
Press `Ctrl+C` in the terminal where the server is running

### To Start Server Again
```powershell
cd BackEnd
node server.js
# Or use the helper script:
.\start-server.ps1
```

### To Run in Development Mode (Auto-reload)
```powershell
cd BackEnd
npm run dev
```

## Troubleshooting

If you see "Connection Refused":
1. Make sure the server is running: Check terminal output
2. Check MongoDB is running: `net start MongoDB`
3. Verify port 8000 is not blocked by firewall
4. Check `.env` file has correct MongoDB URI

---

**Server is ready! You can now use the frontend or test the API directly.** 🚀

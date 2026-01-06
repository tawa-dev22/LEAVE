# Fix Port 8000 Already in Use

## Problem
Port 8000 is already in use by another process (likely a previous server instance).

## Quick Fix

### Option 1: Kill the Process (Recommended)
```powershell
cd BackEnd
.\kill-port.ps1
```

Or manually:
```powershell
# Find process on port 8000
Get-NetTCPConnection -LocalPort 8000 | Select-Object OwningProcess

# Kill the process (replace PID with actual process ID)
Stop-Process -Id <PID> -Force
```

### Option 2: Use a Different Port
Edit `.env` file and change:
```env
PORT=8001
```

Then update frontend `.env.local`:
```env
VITE_API_URL=http://localhost:8001/api
```

## Verify Port is Free
```powershell
Test-NetConnection -ComputerName localhost -Port 8000 -InformationLevel Quiet
```

If returns `False`, port is free!

## Start Server
```powershell
cd BackEnd
npm start
```

## Prevention
Always stop the server properly with `Ctrl+C` instead of closing the terminal.

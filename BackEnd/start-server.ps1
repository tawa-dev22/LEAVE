# Start Server Script
Write-Host "Starting Leave Management Backend Server..." -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB is accessible
Write-Host "Checking MongoDB connection..." -ForegroundColor Yellow
try {
    $mongoTest = Test-NetConnection -ComputerName 127.0.0.1 -Port 27017 -InformationLevel Quiet -WarningAction SilentlyContinue
    if ($mongoTest) {
        Write-Host "✓ MongoDB port is accessible" -ForegroundColor Green
    } else {
        Write-Host "⚠ MongoDB port 27017 is not accessible" -ForegroundColor Yellow
        Write-Host "  Make sure MongoDB is running:" -ForegroundColor White
        Write-Host "    net start MongoDB" -ForegroundColor Cyan
        Write-Host "  Or check MongoDB Atlas connection string in .env" -ForegroundColor White
    }
} catch {
    Write-Host "⚠ Could not check MongoDB connection" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Starting Express server..." -ForegroundColor Yellow
Write-Host "Server will run on: http://localhost:8000" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor White
Write-Host ""

node server.js

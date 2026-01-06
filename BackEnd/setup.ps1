# Express.js Backend Setup Script (MongoDB)
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Express.js Backend Setup (MongoDB)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if ($nodeCmd) {
    $nodeVersion = node -v
    Write-Host "✓ Node.js is installed: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "✗ Node.js is NOT installed" -ForegroundColor Red
    Write-Host "  Download from: https://nodejs.org/" -ForegroundColor Yellow
    Write-Host "  Install Node.js and restart PowerShell" -ForegroundColor Yellow
    exit 1
}

Write-Host ""

# Check npm
Write-Host "Checking npm..." -ForegroundColor Yellow
$npmCmd = Get-Command npm -ErrorAction SilentlyContinue
if ($npmCmd) {
    $npmVersion = npm -v
    Write-Host "✓ npm is installed: $npmVersion" -ForegroundColor Green
} else {
    Write-Host "✗ npm is NOT installed" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Check MongoDB
Write-Host "Checking MongoDB..." -ForegroundColor Yellow
$mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
if ($mongoService) {
    if ($mongoService.Status -eq 'Running') {
        Write-Host "✓ MongoDB service is running" -ForegroundColor Green
    } else {
        Write-Host "⚠ MongoDB service is installed but not running" -ForegroundColor Yellow
        Write-Host "  Start with: net start MongoDB" -ForegroundColor Cyan
    }
} else {
    Write-Host "⚠ MongoDB service not found" -ForegroundColor Yellow
    Write-Host "  Download from: https://www.mongodb.com/try/download/community" -ForegroundColor Yellow
    Write-Host "  Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "Creating .env file..." -ForegroundColor Yellow
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "✓ .env file created" -ForegroundColor Green
    Write-Host ""
    Write-Host "⚠ Please edit .env file and set:" -ForegroundColor Yellow
    Write-Host "   - MONGODB_URI (default: mongodb://127.0.0.1:27017/leave_management)" -ForegroundColor White
    Write-Host "   - JWT_SECRET (generate a random secret)" -ForegroundColor White
} else {
    Write-Host "✓ .env file already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "Creating uploads directory..." -ForegroundColor Yellow
if (-not (Test-Path "uploads/leave-attachments")) {
    New-Item -ItemType Directory -Path "uploads/leave-attachments" -Force | Out-Null
    Write-Host "✓ Uploads directory created" -ForegroundColor Green
} else {
    Write-Host "✓ Uploads directory already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Make sure MongoDB is running" -ForegroundColor White
Write-Host "2. Edit .env file with your MongoDB URI" -ForegroundColor White
Write-Host "3. Seed database: npm run seed" -ForegroundColor Cyan
Write-Host "4. Start server: npm start" -ForegroundColor Cyan
Write-Host ""

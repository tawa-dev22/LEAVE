# Kill Process on Port 8000
Write-Host "Finding process on port 8000..." -ForegroundColor Yellow

$connection = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue

if ($connection) {
    $processId = $connection.OwningProcess
    $process = Get-Process -Id $processId -ErrorAction SilentlyContinue
    
    if ($process) {
        Write-Host "Found process: $($process.ProcessName) (PID: $processId)" -ForegroundColor Cyan
        Write-Host "Killing process..." -ForegroundColor Yellow
        
        Stop-Process -Id $processId -Force
        
        Start-Sleep -Seconds 1
        
        $check = Get-Process -Id $processId -ErrorAction SilentlyContinue
        if (-not $check) {
            Write-Host "✓ Process killed successfully!" -ForegroundColor Green
            Write-Host "You can now start the server with: npm start" -ForegroundColor Cyan
        } else {
            Write-Host "⚠ Process may still be running" -ForegroundColor Yellow
        }
    } else {
        Write-Host "Process not found" -ForegroundColor Red
    }
} else {
    Write-Host "No process found on port 8000" -ForegroundColor Green
    Write-Host "Port 8000 is available!" -ForegroundColor Green
}

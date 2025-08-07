# Start MSME Platform Development Server
Set-Location "d:\Ideathon\msme-platform"
Write-Host "Starting MSME Platform Development Server..." -ForegroundColor Green
Write-Host "Working Directory: $(Get-Location)" -ForegroundColor Yellow

# Try npm run dev
try {
    & npm run dev
} catch {
    Write-Host "npm failed, trying alternative..." -ForegroundColor Red
    # Try direct next command
    & node node_modules/next/dist/bin/next dev
}

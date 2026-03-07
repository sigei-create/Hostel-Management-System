# reset-frontend.ps1
cd C:\Users\HP\Hostel-Management\frontend

Write-Host "🧹 Cleaning node_modules, cache, and lock file..."
Remove-Item -Recurse -Force node_modules, .cache -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue

Write-Host "📦 Installing Chart.js v3.9.1..."
npm install chart.js@3.9.1

Write-Host "🔄 Reinstalling all dependencies..."
npm install

Write-Host "✅ Verifying Chart.js version..."
npm list chart.js

Write-Host "🚀 Reset complete. Now run 'npm run dev' from project root."

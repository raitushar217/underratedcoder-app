# UnderratedCoder App - Environment Check Script
# Run this script to verify your development environment setup

Write-Host "`n🔍 UnderratedCoder App - Environment Check" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

$criticalPassed = $true

# Function to check command
function Test-Command {
    param($Command)
    try {
        if (Get-Command $Command -ErrorAction Stop) {
            return $true
        }
    }
    catch {
        return $false
    }
}

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
if (Test-Command "node") {
    $nodeVersion = node --version
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
    
    # Check if version is >= 18
    $majorVersion = [int]($nodeVersion -replace 'v', '' -split '\.')[0]
    if ($majorVersion -lt 18) {
        Write-Host "⚠️  Warning: Node.js version should be 18 or higher" -ForegroundColor Yellow
    }
}
else {
    Write-Host "❌ Node.js: Not found" -ForegroundColor Red
    Write-Host "   Install from: https://nodejs.org/" -ForegroundColor Gray
    $criticalPassed = $false
}
Write-Host ""

# Check npm
Write-Host "Checking npm..." -ForegroundColor Yellow
if (Test-Command "npm") {
    $npmVersion = npm --version
    Write-Host "✅ npm: $npmVersion" -ForegroundColor Green
}
else {
    Write-Host "❌ npm: Not found" -ForegroundColor Red
    $criticalPassed = $false
}
Write-Host ""

# Check Java
Write-Host "Checking Java..." -ForegroundColor Yellow
if (Test-Command "java") {
    $javaVersion = java -version 2>&1 | Select-Object -First 1
    Write-Host "✅ Java: $javaVersion" -ForegroundColor Green
}
else {
    Write-Host "❌ Java: Not found" -ForegroundColor Red
    Write-Host "   Install JDK 17+ from: https://adoptium.net/" -ForegroundColor Gray
    $criticalPassed = $false
}
Write-Host ""

# Check Android SDK
Write-Host "Checking Android SDK..." -ForegroundColor Yellow
if ($env:ANDROID_HOME) {
    Write-Host "✅ ANDROID_HOME: $env:ANDROID_HOME" -ForegroundColor Green
    
    if (Test-Command "adb") {
        $adbVersion = adb --version 2>&1 | Select-Object -First 1
        Write-Host "✅ ADB: $adbVersion" -ForegroundColor Green
    }
    else {
        Write-Host "❌ ADB not in PATH" -ForegroundColor Red
        Write-Host "   Add to PATH: $env:ANDROID_HOME\platform-tools" -ForegroundColor Gray
    }
}
else {
    Write-Host "❌ ANDROID_HOME not set" -ForegroundColor Red
    Write-Host "   Set ANDROID_HOME environment variable to your Android SDK path" -ForegroundColor Gray
    Write-Host "   Example: C:\Users\YourUsername\AppData\Local\Android\Sdk" -ForegroundColor Gray
    $criticalPassed = $false
}
Write-Host ""

# Check for node_modules
Write-Host "Checking dependencies..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "✅ node_modules directory exists" -ForegroundColor Green
}
else {
    Write-Host "❌ node_modules not found" -ForegroundColor Red
    Write-Host "   Run: npm install" -ForegroundColor Gray
    $criticalPassed = $false
}
Write-Host ""

# Check for android/local.properties
Write-Host "Checking Android configuration..." -ForegroundColor Yellow
if (Test-Path "android/local.properties") {
    Write-Host "✅ android/local.properties exists" -ForegroundColor Green
    $sdkLocation = Get-Content "android/local.properties" | Where-Object { $_ -match "sdk.dir" }
    if ($sdkLocation) {
        Write-Host "   SDK location: $($sdkLocation -replace 'sdk.dir=', '')" -ForegroundColor Gray
    }
}
else {
    Write-Host "⚠️  android/local.properties not found" -ForegroundColor Yellow
    Write-Host "   This might be needed if build fails with 'SDK location not found'" -ForegroundColor Gray
    Write-Host "   Create it with: echo sdk.dir=$env:ANDROID_HOME > android\local.properties" -ForegroundColor Gray
}
Write-Host ""

# Check connected devices
Write-Host "Checking connected devices..." -ForegroundColor Yellow
if (Test-Command "adb") {
    $devices = adb devices | Select-Object -Skip 1 | Where-Object { $_.Trim() -ne "" }
    if ($devices) {
        Write-Host "✅ Connected devices:" -ForegroundColor Green
        $devices | ForEach-Object { Write-Host "   $_" -ForegroundColor Gray }
    }
    else {
        Write-Host "⚠️  No devices connected" -ForegroundColor Yellow
        Write-Host "   Start an emulator or connect a physical device" -ForegroundColor Gray
    }
}
Write-Host ""

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Summary
if ($criticalPassed) {
    Write-Host "✅ All critical requirements met!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Make sure an emulator is running or device is connected" -ForegroundColor Gray
    Write-Host "2. Run: npm start (in one terminal)" -ForegroundColor Gray
    Write-Host "3. Run: npm run android (in another terminal)" -ForegroundColor Gray
}
else {
    Write-Host "❌ Some critical requirements are missing" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please fix the issues above before running the app" -ForegroundColor Yellow
    Write-Host "See SETUP.md for detailed instructions" -ForegroundColor Gray
}

Write-Host ""
Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

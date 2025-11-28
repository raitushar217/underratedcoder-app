# Complete React Native Setup and Run Script
# Run this from: a:\underratedcoder\

Write-Host "🚀 UnderratedCoder React Native Setup" -ForegroundColor Yellow
Write-Host "======================================" -ForegroundColor Yellow
Write-Host ""

# Step 1: Check if React Native CLI is installed
Write-Host "📋 Step 1: Checking React Native CLI..." -ForegroundColor Cyan
if (!(Get-Command npx -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js/npx not found. Please install Node.js first." -ForegroundColor Red
    exit 1
}
Write-Host "✅ npx found" -ForegroundColor Green

# Step 2: Create React Native Project
Write-Host ""
Write-Host "📋 Step 2: Creating React Native project..." -ForegroundColor Cyan
$projectName = "UnderratedCoderApp"

if (Test-Path $projectName) {
    Write-Host "⚠️  Project folder already exists. Using existing folder." -ForegroundColor Yellow
} else {
    Write-Host "Creating new React Native TypeScript project..." -ForegroundColor White
    npx react-native@latest init $projectName --template react-native-template-typescript
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to create React Native project" -ForegroundColor Red
        exit 1
    }
}

# Step 3: Navigate to project
Set-Location $projectName
Write-Host "✅ Project created/found: $projectName" -ForegroundColor Green

# Step 4: Install Dependencies
Write-Host ""
Write-Host "📋 Step 3: Installing dependencies..." -ForegroundColor Cyan
Write-Host "This may take a few minutes..." -ForegroundColor Yellow

$packages = @(
    "@react-navigation/native",
    "@react-navigation/stack",
    "react-native-screens",
    "react-native-safe-area-context",
    "react-native-gesture-handler",
    "react-native-vector-icons",
    "react-native-svg",
    "react-native-webview",
    "react-native-linear-gradient"
)

foreach ($package in $packages) {
    Write-Host "Installing $package..." -ForegroundColor White
    npm install $package
}

Write-Host "✅ All dependencies installed" -ForegroundColor Green

# Step 5: Copy Source Files
Write-Host ""
Write-Host "📋 Step 4: Copying source files..." -ForegroundColor Cyan

# Create src directory structure
$srcDirs = @("src", "src\components", "src\components\ui", "src\screens", "src\navigation", "src\types", "src\styles", "src\assets", "src\assets\images")
foreach ($dir in $srcDirs) {
    if (!(Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
}

# Copy files from react-native-app folder
$sourceBase = "..\react-native-app"
if (Test-Path $sourceBase) {
    Write-Host "Copying components..." -ForegroundColor White
    Copy-Item "$sourceBase\src\components\*.tsx" -Destination "src\components\" -Force -ErrorAction SilentlyContinue
    Copy-Item "$sourceBase\src\components\ui\*.tsx" -Destination "src\components\ui\" -Force -ErrorAction SilentlyContinue
    Copy-Item "$sourceBase\src\screens\*.tsx" -Destination "src\screens\" -Force -ErrorAction SilentlyContinue
    Copy-Item "$sourceBase\src\navigation\*.tsx" -Destination "src\navigation\" -Force -ErrorAction SilentlyContinue
    Copy-Item "$sourceBase\src\types\*.ts" -Destination "src\types\" -Force -ErrorAction SilentlyContinue
    Copy-Item "$sourceBase\src\styles\*.ts" -Destination "src\styles\" -Force -ErrorAction SilentlyContinue
    Copy-Item "$sourceBase\App.tsx" -Destination ".\" -Force -ErrorAction SilentlyContinue
    
    Write-Host "✅ Source files copied" -ForegroundColor Green
} else {
    Write-Host "⚠️  Source folder not found. You'll need to copy files manually." -ForegroundColor Yellow
}

# Step 6: Configure Android
Write-Host ""
Write-Host "📋 Step 5: Configuring Android..." -ForegroundColor Cyan

$buildGradle = "android\app\build.gradle"
if (Test-Path $buildGradle) {
    $content = Get-Content $buildGradle -Raw
    if ($content -notmatch "react-native-vector-icons") {
        Add-Content $buildGradle "`napply from: `"../../node_modules/react-native-vector-icons/fonts.gradle`""
        Write-Host "✅ Android vector icons configured" -ForegroundColor Green
    } else {
        Write-Host "✅ Android already configured" -ForegroundColor Green
    }
}

# Step 7: Copy Assets
Write-Host ""
Write-Host "📋 Step 6: Setting up assets..." -ForegroundColor Cyan
Write-Host "⚠️  Remember to copy your logo images from:" -ForegroundColor Yellow
Write-Host "   From: ..\assets\*.png" -ForegroundColor White
Write-Host "   To: src\assets\images\" -ForegroundColor White

# Final Instructions
Write-Host ""
Write-Host "✅ Setup Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "======================================" -ForegroundColor Yellow
Write-Host "🎉 Next Steps:" -ForegroundColor Yellow
Write-Host "======================================" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Copy your logo images:" -ForegroundColor Cyan
Write-Host "   Copy-Item ..\assets\*.png -Destination src\assets\images\" -ForegroundColor White
Write-Host ""
Write-Host "2. Run the app:" -ForegroundColor Cyan
Write-Host "   For Android:" -ForegroundColor White
Write-Host "   npm run android" -ForegroundColor Green
Write-Host ""
Write-Host "3. Start Metro bundler (if not auto-started):" -ForegroundColor Cyan
Write-Host "   npm start" -ForegroundColor Green
Write-Host ""
Write-Host "======================================" -ForegroundColor Yellow
Write-Host ""
Write-Host "📱 For Android, make sure:" -ForegroundColor Yellow
Write-Host "   - Android Studio is installed" -ForegroundColor White
Write-Host "   - An emulator is running OR device is connected" -ForegroundColor White
Write-Host "   - USB debugging is enabled (for physical device)" -ForegroundColor White
Write-Host ""
Write-Host "Happy Coding! 🚀" -ForegroundColor Green

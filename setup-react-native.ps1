# React Native App Setup Script for Windows
# Run this in PowerShell

Write-Host "====================================" -ForegroundColor Cyan
Write-Host "UnderratedCoder React Native Setup" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js $nodeVersion is installed" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if npm is installed
Write-Host "Checking npm installation..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✓ npm $npmVersion is installed" -ForegroundColor Green
} catch {
    Write-Host "✗ npm is not installed" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Step 1: Initialize React Native Project" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan

$projectName = "UnderratedCoder"
$projectPath = Join-Path $PWD $projectName

if (Test-Path $projectPath) {
    Write-Host "⚠ Project directory '$projectName' already exists" -ForegroundColor Yellow
    $continue = Read-Host "Do you want to continue and overwrite? (y/n)"
    if ($continue -ne 'y') {
        Write-Host "Setup cancelled" -ForegroundColor Red
        exit 0
    }
}

Write-Host "Creating React Native project..." -ForegroundColor Yellow
npx react-native@latest init $projectName --template react-native-template-typescript

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to create React Native project" -ForegroundColor Red
    exit 1
}

Write-Host "✓ React Native project created successfully" -ForegroundColor Green

# Navigate to project directory
Set-Location $projectPath

Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Step 2: Installing Dependencies" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan

Write-Host "Installing navigation libraries..." -ForegroundColor Yellow
npm install @react-navigation/native @react-navigation/stack

Write-Host "Installing navigation dependencies..." -ForegroundColor Yellow
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler

Write-Host "Installing UI libraries..." -ForegroundColor Yellow
npm install react-native-vector-icons react-native-svg react-native-linear-gradient

Write-Host "Installing WebView..." -ForegroundColor Yellow
npm install react-native-webview

Write-Host "Installing additional dependencies..." -ForegroundColor Yellow
npm install react-native-reanimated

Write-Host "✓ All dependencies installed" -ForegroundColor Green

Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Step 3: Creating Project Structure" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan

# Create directories
$directories = @(
    "src",
    "src\components",
    "src\components\ui",
    "src\screens",
    "src\navigation",
    "src\styles",
    "src\types",
    "src\assets",
    "src\assets\images"
)

foreach ($dir in $directories) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    Write-Host "✓ Created $dir" -ForegroundColor Green
}

Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Step 4: Configuring Android" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan

# Update android/app/build.gradle
$buildGradlePath = "android\app\build.gradle"
$buildGradleContent = Get-Content $buildGradlePath -Raw
if ($buildGradleContent -notmatch "react-native-vector-icons") {
    $insertLine = 'apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")'
    $buildGradleContent = $insertLine + "`n" + $buildGradleContent
    Set-Content -Path $buildGradlePath -Value $buildGradleContent
    Write-Host "✓ Updated build.gradle for vector icons" -ForegroundColor Green
}

Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Step 5: Updating babel.config.js" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan

$babelConfig = @"
module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    'react-native-reanimated/plugin',
  ],
};
"@

Set-Content -Path "babel.config.js" -Value $babelConfig
Write-Host "✓ Updated babel.config.js" -ForegroundColor Green

Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Copy the component files from react-native-app folder to src folder" -ForegroundColor White
Write-Host "2. Copy App.tsx to the root directory" -ForegroundColor White
Write-Host "3. Run 'npm start' to start Metro bundler" -ForegroundColor White
Write-Host "4. In a new terminal, run 'npm run android' or 'npm run ios'" -ForegroundColor White
Write-Host ""
Write-Host "For detailed instructions, see SETUP_INSTRUCTIONS.md" -ForegroundColor Cyan
Write-Host ""
Write-Host "Project location: $projectPath" -ForegroundColor Green

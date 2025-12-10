#!/bin/bash

echo "🔍 UnderratedCoder App - Environment Check"
echo "=========================================="
echo ""

# Function to check command
check_command() {
    if command -v $1 &> /dev/null; then
        version=$($1 --version 2>&1 | head -n 1)
        echo "✅ $1: $version"
        return 0
    else
        echo "❌ $1: Not found"
        return 1
    fi
}

# Check Node.js
echo "Checking Node.js..."
if command -v node &> /dev/null; then
    node_version=$(node --version)
    echo "✅ Node.js: $node_version"
    
    # Check if version is >= 18
    major_version=$(echo $node_version | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$major_version" -lt 18 ]; then
        echo "⚠️  Warning: Node.js version should be 18 or higher"
    fi
else
    echo "❌ Node.js: Not found"
    echo "   Install from: https://nodejs.org/"
fi

echo ""

# Check npm
echo "Checking npm..."
check_command npm

echo ""

# Check Java
echo "Checking Java..."
if command -v java &> /dev/null; then
    java_version=$(java -version 2>&1 | head -n 1)
    echo "✅ Java: $java_version"
else
    echo "❌ Java: Not found"
    echo "   Install JDK 17+ from: https://adoptium.net/"
fi

echo ""

# Check Android SDK
echo "Checking Android SDK..."
if [ ! -z "$ANDROID_HOME" ]; then
    echo "✅ ANDROID_HOME: $ANDROID_HOME"
    
    if command -v adb &> /dev/null; then
        adb_version=$(adb --version 2>&1 | head -n 1)
        echo "✅ ADB: $adb_version"
    else
        echo "❌ ADB not in PATH"
        echo "   Add to PATH: $ANDROID_HOME/platform-tools"
    fi
else
    echo "❌ ANDROID_HOME not set"
    echo "   Set ANDROID_HOME environment variable to your Android SDK path"
fi

echo ""

# Check for node_modules
echo "Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "✅ node_modules directory exists"
else
    echo "❌ node_modules not found"
    echo "   Run: npm install"
fi

echo ""

# Check for android/local.properties
echo "Checking Android configuration..."
if [ -f "android/local.properties" ]; then
    echo "✅ android/local.properties exists"
    echo "   SDK location: $(grep 'sdk.dir' android/local.properties | cut -d'=' -f2)"
else
    echo "⚠️  android/local.properties not found"
    echo "   This might be needed if build fails with 'SDK location not found'"
fi

echo ""

# Check connected devices
echo "Checking connected devices..."
if command -v adb &> /dev/null; then
    devices=$(adb devices | tail -n +2 | grep -v "^$")
    if [ ! -z "$devices" ]; then
        echo "✅ Connected devices:"
        echo "$devices"
    else
        echo "⚠️  No devices connected"
        echo "   Start an emulator or connect a physical device"
    fi
fi

echo ""
echo "=========================================="
echo ""

# Check if critical requirements are met
critical_passed=true

if ! command -v node &> /dev/null; then
    critical_passed=false
fi

if ! command -v npm &> /dev/null; then
    critical_passed=false
fi

if ! command -v java &> /dev/null; then
    critical_passed=false
fi

if [ -z "$ANDROID_HOME" ]; then
    critical_passed=false
fi

if [ ! -d "node_modules" ]; then
    critical_passed=false
fi

if [ "$critical_passed" = true ]; then
    echo "✅ All critical requirements met!"
    echo ""
    echo "Next steps:"
    echo "1. Make sure an emulator is running or device is connected"
    echo "2. Run: npm start (in one terminal)"
    echo "3. Run: npm run android (in another terminal)"
else
    echo "❌ Some critical requirements are missing"
    echo ""
    echo "Please fix the issues above before running the app"
    echo "See SETUP.md for detailed instructions"
fi

echo ""

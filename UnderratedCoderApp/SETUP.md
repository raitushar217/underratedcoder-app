# Setup Guide for New Contributors

This guide will help you set up the UnderratedCoder app on your local machine.

## 🚀 Quick Start Checklist

Before running the app, make sure you have completed ALL these steps:

- [ ] Node.js (v18+) installed
- [ ] Android Studio installed with SDK
- [ ] Java JDK 17+ installed
- [ ] Git installed
- [ ] Repository cloned
- [ ] Dependencies installed (`npm install`)
- [ ] Vector icons linked (`npx react-native-asset`)
- [ ] Android emulator running OR physical device connected
- [ ] Metro bundler started (`npm start`)
- [ ] App built and deployed (`npm run android`)

---

## 📋 Detailed Setup Instructions

### 1. Install Prerequisites

#### Windows Users:

**Node.js**
1. Download from [nodejs.org](https://nodejs.org/) (LTS version recommended)
2. Run installer and follow prompts
3. Verify: `node --version` and `npm --version`

**Java JDK**
1. Download JDK 17 from [Oracle](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://adoptium.net/)
2. Install and note the installation path
3. Set JAVA_HOME environment variable:
   - Right-click "This PC" → Properties → Advanced system settings
   - Environment Variables → New (System variables)
   - Variable name: `JAVA_HOME`
   - Variable value: `C:\Program Files\Java\jdk-17` (or your path)
4. Verify: `java -version`

**Android Studio**
1. Download from [developer.android.com/studio](https://developer.android.com/studio)
2. During installation, select:
   - Android SDK
   - Android SDK Platform
   - Android Virtual Device
   - Android SDK Build-Tools
3. Open Android Studio → More Actions → SDK Manager
4. In SDK Platforms tab, install:
   - Android 14.0 (API Level 34)
   - Android 13.0 (API Level 33)
5. In SDK Tools tab, install:
   - Android SDK Build-Tools
   - Android Emulator
   - Android SDK Platform-Tools
   - Intel x86 Emulator Accelerator (HAXM installer)

**Set Android Environment Variables**
1. Right-click "This PC" → Properties → Advanced system settings
2. Environment Variables → System variables
3. Add new variable:
   - Name: `ANDROID_HOME`
   - Value: `C:\Users\YourUsername\AppData\Local\Android\Sdk`
4. Edit "Path" variable and add:
   - `%ANDROID_HOME%\platform-tools`
   - `%ANDROID_HOME%\tools`
   - `%ANDROID_HOME%\tools\bin`
5. Verify: `adb --version`

### 2. Clone and Setup Project

```bash
# Clone repository
git clone https://github.com/raitushar217/underratedcoder-app.git

# Navigate to project
cd underratedcoder-app/UnderratedCoderApp

# Install dependencies
npm install

# IMPORTANT: Link vector icons
npx react-native-asset

# If above doesn't work, try:
npx react-native link react-native-vector-icons
```

### 3. Create Android local.properties (if needed)

If you get "SDK location not found" error:

```bash
# Navigate to android folder
cd android

# Create local.properties file
echo sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk > local.properties

# Go back to project root
cd ..
```

Replace `YourUsername` with your actual Windows username.

### 4. Setup Android Emulator

**Option A: Using Android Studio**
1. Open Android Studio
2. Click "More Actions" → "Virtual Device Manager"
3. Click "Create Device"
4. Select a device (e.g., Pixel 5)
5. Select system image (Android 13 or 14)
6. Click Finish
7. Click Play button to start emulator

**Option B: Using Command Line**
```bash
# List available emulators
emulator -list-avds

# Start an emulator
emulator -avd Pixel_5_API_33
```

### 5. Run the App

**Terminal 1 - Start Metro Bundler:**
```bash
npm start
```

**Terminal 2 - Build and Install App:**
```bash
npm run android
```

The app should build and launch on your emulator/device!

---

## 🔧 Common Problems & Fixes

### Problem: "npm install" fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Problem: Icons are boxes/squares

**Cause:** Vector icons not linked properly

**Solution:**
```bash
npx react-native-asset
# Then rebuild
npm run android
```

### Problem: "Unable to load script. Make sure you're running Metro"

**Solution:**
```bash
# Terminal 1: Start Metro with cache reset
npm start -- --reset-cache

# Terminal 2: Rebuild app
npm run android
```

### Problem: Build fails with Gradle error

**Solution:**
```bash
cd android

# Clean build
gradlew clean

# Try building directly
gradlew assembleDebug

cd ..

# Then run app
npm run android
```

### Problem: "No connected devices"

**Solution:**
```bash
# Check connected devices
adb devices

# If no devices shown, restart adb
adb kill-server
adb start-server

# Check again
adb devices
```

### Problem: App crashes immediately

**Solutions:**
1. Make sure Metro bundler is running
2. Open dev menu: Shake device or `Ctrl+M`
3. Select "Reload"
4. Check Metro bundler logs for errors

### Problem: "Execution failed for task ':app:installDebug'"

**Solutions:**
1. Ensure emulator is fully booted (wait for home screen)
2. Uninstall old version: `adb uninstall com.underratedcoderapp`
3. Try again: `npm run android`

---

## 📱 Testing on Physical Device

1. **Enable Developer Options:**
   - Settings → About Phone
   - Tap "Build Number" 7 times

2. **Enable USB Debugging:**
   - Settings → Developer Options
   - Turn on "USB Debugging"

3. **Connect Device:**
   - Connect via USB
   - Allow USB debugging prompt on phone
   - Verify: `adb devices` should show your device

4. **Run App:**
   ```bash
   npm run android
   ```

---

## 🎯 Verify Everything Works

Run these commands to verify your setup:

```bash
# Check Node.js
node --version  # Should be v18 or higher

# Check npm
npm --version

# Check Java
java -version  # Should be 17 or higher

# Check Android SDK
adb --version

# Check connected devices
adb devices

# Check React Native
npx react-native --version
```

---

## 💡 Development Tips

### Reload App
- Press `R` twice in terminal
- Or `Ctrl+M` → Reload

### Clear Cache
```bash
npm start -- --reset-cache
```

### View Logs
```bash
npx react-native log-android
```

### Debug Build Info
```bash
cd android
./gradlew app:dependencies
```

---

## 📞 Still Having Issues?

1. **Check Node/npm versions:** Ensure you're using Node 18+
2. **Restart everything:**
   - Close all terminals
   - Close Android Studio
   - Restart emulator
   - Run `npm start` then `npm run android`
3. **Clean install:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   cd android
   ./gradlew clean
   cd ..
   npm run android
   ```

4. **Check for specific error messages** and search on:
   - [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)
   - [React Native GitHub Issues](https://github.com/facebook/react-native/issues)
   - [React Native Documentation](https://reactnative.dev/docs/troubleshooting)

---

## ✅ Success!

If the app launches successfully:
- You should see the UnderratedCoder home screen
- Navigation menu should work
- Icons should display properly
- You can browse courses and content

Happy coding! 🎉

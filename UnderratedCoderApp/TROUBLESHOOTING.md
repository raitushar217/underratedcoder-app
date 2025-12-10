# Quick Troubleshooting Guide

## ⚡ Most Common Issues

### 1. Icons Showing as Boxes ❌

**Problem:** Icons appear as empty boxes or question marks

**Solution:**
```bash
npx react-native-asset
npm run android
```

---

### 2. Metro Bundler Won't Start ❌

**Problem:** `npm start` fails or shows errors

**Solution:**
```bash
# Clear cache
npm start -- --reset-cache

# If that doesn't work, clean reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

---

### 3. Build Fails - "SDK location not found" ❌

**Problem:** Gradle can't find Android SDK

**Solution:**
```bash
# Create android/local.properties file
cd android
echo sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk > local.properties
cd ..
```

Replace `YourUsername` with your actual Windows username.

---

### 4. "No connected devices" ❌

**Problem:** `npm run android` says no devices found

**Solution:**
```bash
# Check devices
adb devices

# If empty, restart ADB
adb kill-server
adb start-server
adb devices

# Start emulator if needed
# In Android Studio: Tools → Device Manager → Play button
```

---

### 5. Gradle Build Error ❌

**Problem:** Build fails with Gradle errors

**Solution:**
```bash
cd android
gradlew clean
cd ..
npm run android
```

---

### 6. App Crashes on Launch ❌

**Problem:** App opens then immediately closes

**Solution:**
1. Make sure Metro bundler is running (`npm start`)
2. Shake device or press `Ctrl+M`
3. Select "Reload"
4. Check Metro logs for errors

---

### 7. "Unable to resolve module" ❌

**Problem:** Metro can't find a module

**Solution:**
```bash
# Stop Metro (Ctrl+C)
npm start -- --reset-cache

# In another terminal
npm run android
```

---

### 8. Images Not Loading ❌

**Problem:** Blank spaces where images should be

**Solution:**
- Check if image files exist in `src/assets/images/`
- Check Metro bundler logs for specific missing files
- Rebuild: `npm run android`

---

## 🔧 Nuclear Option (When Nothing Else Works)

```bash
# Stop everything
# Close all terminals
# Close Android Studio

# Clean everything
rm -rf node_modules
rm package-lock.json
rm -rf android/build
rm -rf android/app/build

# Fresh install
npm install
npx react-native-asset

# Clean Android
cd android
gradlew clean
cd ..

# Restart
npm start
# Wait for Metro to start, then in new terminal:
npm run android
```

---

## 🎯 Environment Check

Run this before troubleshooting:

**Windows:**
```powershell
.\check-environment.ps1
```

**Linux/Mac:**
```bash
bash check-environment.sh
```

---

## 📞 Still Stuck?

1. Read the full [SETUP.md](./SETUP.md) guide
2. Check your setup: `.\check-environment.ps1`
3. Search error on [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)
4. Check [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting)

---

## ✅ Success Indicators

App is working correctly when:
- Metro bundler shows "Ready" with no errors
- App launches without crashing
- Home screen displays with logo
- Icons appear correctly (not boxes)
- Navigation works between screens
- Images load properly

---

## 💡 Prevention Tips

- Always run `npm install` after pulling new code
- Run `npx react-native-asset` after installing new dependencies
- Keep Android Studio and SDK tools updated
- Clear Metro cache regularly: `npm start -- --reset-cache`
- Check `adb devices` before running build

# Installation Checklist

Use this checklist to ensure you have everything needed before starting.

## ✅ Pre-Installation Checklist

### Required Software
- [ ] Node.js v18 or higher installed
  - Download: https://nodejs.org/
  - Verify: `node --version`

- [ ] npm installed (comes with Node.js)
  - Verify: `npm --version`

- [ ] Java JDK 17 or higher installed
  - Download: https://adoptium.net/
  - Verify: `java -version`

- [ ] Android Studio installed
  - Download: https://developer.android.com/studio
  - Components needed: Android SDK, SDK Platform, Android Virtual Device

- [ ] Git installed
  - Download: https://git-scm.com/
  - Verify: `git --version`

### Environment Setup
- [ ] ANDROID_HOME environment variable set
  - Path: `C:\Users\YourUsername\AppData\Local\Android\Sdk` (Windows)
  - Path: `~/Library/Android/sdk` (Mac)
  - Path: `~/Android/Sdk` (Linux)

- [ ] Android SDK tools in PATH
  - Add: `%ANDROID_HOME%\platform-tools` (Windows)
  - Add: `%ANDROID_HOME%\tools` (Windows)
  - Verify: `adb --version`

- [ ] JAVA_HOME environment variable set (if needed)
  - Path to your JDK installation
  - Example: `C:\Program Files\Java\jdk-17`

### Android Emulator
- [ ] At least one AVD (Android Virtual Device) created
  - In Android Studio: Tools → Device Manager → Create Device
  - Recommended: Pixel 5, Android 13 or 14

### Project Setup
- [ ] Repository cloned
  ```bash
  git clone https://github.com/raitushar217/underratedcoder-app.git
  ```

- [ ] Dependencies installed
  ```bash
  cd underratedcoder-app/UnderratedCoderApp
  npm install
  ```

- [ ] Vector icons linked
  ```bash
  npx react-native-asset
  ```

- [ ] Environment verified
  ```bash
  # Windows
  .\check-environment.ps1
  
  # Linux/Mac
  bash check-environment.sh
  ```

## 🚀 Ready to Run?

If all items are checked, you're ready to start the app:

1. **Terminal 1:**
   ```bash
   npm start
   ```

2. **Terminal 2:**
   ```bash
   npm run android
   ```

## 📋 First-Time Setup Commands

Run these in order:

```bash
# 1. Clone repository
git clone https://github.com/raitushar217/underratedcoder-app.git
cd underratedcoder-app/UnderratedCoderApp

# 2. Install dependencies
npm install

# 3. Link vector icons
npx react-native-asset

# 4. Check environment (Windows)
.\check-environment.ps1

# 5. Create local.properties (if needed)
echo sdk.dir=%ANDROID_HOME% > android\local.properties

# 6. Start Metro bundler
npm start

# 7. In new terminal, run app
npm run android
```

## ⚠️ Common Issues

If something doesn't work:
1. Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
2. Run environment check script
3. Try the "Nuclear Option" in troubleshooting guide
4. Read [SETUP.md](./SETUP.md) for detailed instructions

## 📞 Need Help?

- Full setup guide: [SETUP.md](./SETUP.md)
- Quick fixes: [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
- React Native docs: https://reactnative.dev/docs/environment-setup

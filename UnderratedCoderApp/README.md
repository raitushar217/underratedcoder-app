# UnderratedCoder Mobile App

This is a React Native mobile application for UnderratedCoder platform.

## 📚 Documentation

- **[INSTALLATION_CHECKLIST.md](./INSTALLATION_CHECKLIST.md)** - Step-by-step checklist for first-time setup
- **[SETUP.md](./SETUP.md)** - Detailed setup guide for new contributors
- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Quick fixes for common issues
- **[check-environment.ps1](./check-environment.ps1)** - Windows environment check script
- **[check-environment.sh](./check-environment.sh)** - Linux/Mac environment check script

## 🚀 Quick Start

```bash
# 1. Clone and navigate
git clone https://github.com/raitushar217/underratedcoder-app.git
cd underratedcoder-app/UnderratedCoderApp

# 2. Install dependencies
npm install

# 3. Link icons (IMPORTANT!)
npx react-native-asset

# 4. Check your environment (Windows)
.\check-environment.ps1

# 5. Start Metro bundler
npm start

# 6. Run on Android (in new terminal)
npm run android
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **Yarn** package manager
- **Java Development Kit (JDK)** 17 or higher
- **Android Studio** with Android SDK (API 34 or higher)
- **React Native CLI**: `npm install -g react-native-cli`

### Android Setup
1. Install Android Studio from [developer.android.com](https://developer.android.com/studio)
2. During installation, ensure these components are selected:
   - Android SDK
   - Android SDK Platform
   - Android Virtual Device (AVD)
3. Configure environment variables:
   - `ANDROID_HOME`: Path to Android SDK (e.g., `C:\Users\YourName\AppData\Local\Android\Sdk`)
   - Add to PATH: `%ANDROID_HOME%\platform-tools` and `%ANDROID_HOME%\tools`

## Installation Steps

### Step 1: Clone the Repository

```bash
git clone https://github.com/raitushar217/underratedcoder-app.git
cd underratedcoder-app/UnderratedCoderApp
```

### Step 2: Install Dependencies

```bash
npm install
# or
yarn install
```

### Step 3: Link Vector Icons (Important!)

After installing dependencies, link the react-native-vector-icons fonts:

```bash
npx react-native-asset
```

If the above doesn't work, manually link by running:

```bash
npx react-native link react-native-vector-icons
```

### Step 4: Clean and Rebuild (if needed)

If you encounter build issues:

```bash
# Clean Android build
cd android
./gradlew clean
cd ..

# For Windows
cd android
gradlew clean
cd ..
```

## Running the App

### Step 1: Start Metro Bundler

Open a terminal in the project root and start Metro:

```bash
npm start
# or
yarn start
```

### Step 2: Run on Android

**Option A: Using Emulator**
1. Open Android Studio
2. Go to Tools → Device Manager
3. Create or start an AVD (Android Virtual Device)
4. Once emulator is running, in a new terminal:

```bash
npm run android
# or
yarn android
```

**Option B: Using Physical Device**
1. Enable USB Debugging on your Android phone (Settings → Developer Options)
2. Connect phone via USB
3. Verify device is connected: `adb devices`
4. Run: `npm run android`

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

## Common Issues & Solutions

### Issue 1: Icons Not Showing
**Solution:** Link vector icons after installing dependencies
```bash
npx react-native-asset
```

### Issue 2: Metro Bundler Error - "Unable to resolve module"
**Solution:** Clear cache and reinstall
```bash
npm start -- --reset-cache
# or delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Issue 3: Android Build Failed - "SDK location not found"
**Solution:** Create `android/local.properties` file with:
```properties
sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk
```
(Replace with your actual Android SDK path)

### Issue 4: Gradle Build Error
**Solution:** Clean and rebuild
```bash
cd android
./gradlew clean
./gradlew assembleDebug
cd ..
```

### Issue 5: "Command failed: gradlew.bat app:installDebug"
**Solution:** 
1. Make sure emulator is running
2. Check `adb devices` to verify connection
3. Try: `adb kill-server` then `adb start-server`
4. Run `npm run android` again

### Issue 6: Images Not Loading
**Solution:** Make sure all image assets exist in `src/assets/images/` directory. Check console for specific missing images.

### Issue 7: App crashes on startup
**Solution:**
1. Check Metro bundler is running
2. Reload app: Shake device or press `Ctrl+M` (Windows) / `Cmd+M` (Mac)
3. Select "Reload" from dev menu

## Development Tips

### Hot Reload
When you save changes, the app automatically updates. For manual reload:
- **Android**: Press `R` twice or `Ctrl+M` → Reload
- Shake device or press hardware menu button for dev menu

### Debug Menu
- **Android Emulator**: `Ctrl+M` (Windows) or `Cmd+M` (Mac)
- **Physical Device**: Shake the device

### Checking Logs
```bash
# View all logs
npx react-native log-android

# Or use adb
adb logcat
```

## Project Structure

```
UnderratedCoderApp/
├── android/              # Android native code
├── ios/                  # iOS native code (if applicable)
├── src/
│   ├── assets/          # Images and static files
│   ├── components/      # Reusable components
│   ├── context/         # React Context (Theme, etc.)
│   ├── data/           # Static data files
│   ├── navigation/      # Navigation configuration
│   ├── screens/        # App screens
│   └── styles/         # Global styles
├── App.tsx             # Main app component
└── package.json        # Dependencies
```

## Key Dependencies

- **react-native**: 0.82.1
- **react-navigation**: Navigation between screens
- **react-native-vector-icons**: Icon library (Feather icons)
- **react-native-linear-gradient**: Gradient backgrounds
- **react-native-svg**: SVG support

## Need Help?

If you're still having issues after trying the solutions above:

1. Check React Native documentation: [reactnative.dev](https://reactnative.dev/docs/troubleshooting)
2. Ensure your environment is properly set up: [Environment Setup Guide](https://reactnative.dev/docs/set-up-your-environment)
3. Search for similar issues on [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)

## Additional Notes

- Make sure your Node.js version is compatible (v18+)
- For Windows users, run terminals as Administrator if you face permission issues
- Keep Android Studio and SDK tools updated
- Minimum Android API level: 21 (Android 5.0)

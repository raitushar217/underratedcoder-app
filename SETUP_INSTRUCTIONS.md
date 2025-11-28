# Complete Setup Instructions for React Native App

## Prerequisites Check

Before starting, ensure you have:
- [ ] Node.js (v18 or higher) - `node --version`
- [ ] npm or yarn - `npm --version`
- [ ] Git installed
- [ ] For Android: Android Studio with Android SDK
- [ ] For iOS (Mac only): Xcode with Command Line Tools

## Step-by-Step Setup

### 1. Initialize React Native Project

Open PowerShell and run:

```powershell
# Navigate to your workspace
cd a:\underratedcoder

# Create new React Native project with TypeScript template
npx react-native@latest init UnderratedCoder --template react-native-template-typescript

# Navigate into the project
cd UnderratedCoder
```

### 2. Install Dependencies

```powershell
# Install navigation libraries
npm install @react-navigation/native @react-navigation/stack

# Install navigation dependencies
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler

# Install UI libraries
npm install react-native-vector-icons react-native-svg react-native-linear-gradient

# Install WebView for Google Forms
npm install react-native-webview

# Install peer dependencies
npm install react-native-reanimated
```

### 3. Configure Android

#### 3.1. Edit `android/app/build.gradle`

Add this line at the top of the file:

```gradle
apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")
```

#### 3.2. Edit `android/app/src/main/AndroidManifest.xml`

Add internet permission:

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

### 4. Configure iOS (Mac only)

```bash
cd ios
pod install
cd ..
```

### 5. Copy Project Files

Now copy the files from the `react-native-app` folder I created to your new project:

```powershell
# Copy package.json dependencies (merge, don't replace)
# Copy all files from react-native-app/src to UnderratedCoder/src
# Copy App.tsx

# Or manually create the folder structure:
mkdir src
mkdir src\components
mkdir src\components\ui
mkdir src\screens
mkdir src\navigation
mkdir src\styles
mkdir src\types
mkdir src\assets
mkdir src\assets\images
```

### 6. File Structure

Your project should look like this:

```
UnderratedCoder/
├── android/
├── ios/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Badge.tsx
│   │   ├── Login.tsx
│   │   ├── Signup.tsx
│   │   ├── Jobs.tsx
│   │   └── Admissions.tsx
│   ├── screens/
│   │   └── HomeScreen.tsx
│   ├── navigation/
│   │   └── AppNavigator.tsx
│   ├── styles/
│   │   └── colors.ts
│   ├── types/
│   │   └── navigation.ts
│   └── assets/
│       └── images/
├── App.tsx
├── package.json
└── tsconfig.json
```

### 7. Update babel.config.js

Edit `babel.config.js`:

```javascript
module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    'react-native-reanimated/plugin',
  ],
};
```

### 8. Create the Screen Components

I'll create simplified versions of your screens. Create these files:

**src/components/Login.tsx**
**src/components/Signup.tsx**
**src/components/Jobs.tsx**
**src/components/Admissions.tsx**

(I'll create these in the next files)

### 9. Run the App

#### Android:

```powershell
# Start Metro bundler
npm start

# In a new terminal, run:
npm run android
```

#### iOS (Mac only):

```bash
npm run ios
```

### 10. Troubleshooting

#### Issue: Metro bundler not starting
```powershell
npx react-native start --reset-cache
```

#### Issue: Build errors on Android
```powershell
cd android
.\gradlew clean
cd ..
npm run android
```

#### Issue: Vector icons not showing
- Make sure you ran the gradle apply command
- Rebuild the app

#### Issue: Navigation not working
- Verify all navigation dependencies are installed
- Check that GestureHandler is properly initialized

### 11. Adding Your Logo/Images

Place your images in `src/assets/images/` and import them:

```typescript
import Logo from '../assets/images/logo.png';

// Usage in component:
<Image source={Logo} style={{width: 100, height: 100}} />
```

### 12. Testing on Physical Device

#### Android:
1. Enable Developer Options on your device
2. Enable USB Debugging
3. Connect via USB
4. Run `adb devices` to verify connection
5. Run `npm run android`

#### iOS:
1. Connect iPhone via cable
2. Open `ios/UnderratedCoder.xcworkspace` in Xcode
3. Select your device
4. Click Run button

## Key Differences from Web

1. **No HTML/CSS**: Use React Native components and StyleSheet
2. **Touch instead of Click**: Use `onPress` instead of `onClick`
3. **ScrollView Required**: Wrap scrollable content in `<ScrollView>`
4. **Image Dimensions**: Always specify width/height for images
5. **Text Components**: All text must be wrapped in `<Text>`
6. **No className**: Use `style` prop with StyleSheet objects
7. **SafeArea**: Use `SafeAreaView` for notched devices

## Performance Optimization

1. Use `FlatList` for long lists
2. Optimize images (use smaller sizes)
3. Use `React.memo` for expensive components
4. Avoid inline styles in render methods
5. Use `useCallback` for event handlers

## Next Steps

1. Test all screens and navigation
2. Add form validation
3. Integrate backend APIs
4. Add push notifications
5. Implement analytics
6. Add crash reporting (e.g., Sentry)
7. Optimize app size
8. Test on multiple devices

## Resources

- React Native Docs: https://reactnative.dev/
- React Navigation: https://reactnavigation.org/
- Vector Icons: https://oblador.github.io/react-native-vector-icons/

## Common Commands

```powershell
# Start Metro
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Clear cache
npx react-native start --reset-cache

# Build release APK
cd android
.\gradlew assembleRelease
```

## Need Help?

Check the error messages carefully. Most issues are related to:
1. Missing dependencies
2. Incorrect imports
3. Android/iOS configuration
4. Cache issues

Run `npm start -- --reset-cache` to clear the Metro bundler cache.

---

**Note**: The compile errors you see are normal until you actually initialize the React Native project and install all dependencies. They will disappear once the project is properly set up.

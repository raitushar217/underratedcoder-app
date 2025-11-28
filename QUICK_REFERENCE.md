# Quick Reference: React Native CLI Setup

## Prerequisites
- Node.js 18+
- npm or yarn
- For Android: Android Studio + Android SDK
- For iOS (Mac): Xcode

## Quick Start Commands

```powershell
# 1. Create project
npx react-native@latest init UnderratedCoder --template react-native-template-typescript

cd UnderratedCoder

# 2. Install all dependencies at once
npm install @react-navigation/native @react-navigation/stack react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-vector-icons react-native-svg react-native-linear-gradient react-native-webview react-native-reanimated

# 3. For iOS only (Mac)
cd ios; pod install; cd ..

# 4. Run the app
npm start        # Start Metro
npm run android  # Run on Android
npm run ios      # Run on iOS (Mac only)
```

## File Mapping: Web to React Native

### Components to Create:

1. **src/styles/colors.ts** - Color system ✓ Created
2. **src/types/navigation.ts** - TypeScript types ✓ Created
3. **src/components/ui/Button.tsx** - Custom button ✓ Created
4. **src/components/ui/Input.tsx** - Custom input ✓ Created
5. **src/components/ui/Card.tsx** - Card component ✓ Created
6. **src/components/ui/Badge.tsx** - Badge component ✓ Created
7. **src/screens/HomeScreen.tsx** - Main home screen ✓ Created
8. **src/components/Login.tsx** - Login screen (needs creation)
9. **src/components/Signup.tsx** - Signup screen (needs creation)
10. **src/components/Jobs.tsx** - Jobs screen (needs creation)
11. **src/components/Admissions.tsx** - Admissions screen (needs creation)
12. **src/navigation/AppNavigator.tsx** - Navigation ✓ Created
13. **App.tsx** - Root component ✓ Created

## Component Conversion Examples

### Button
```typescript
// Web
<button className="bg-yellow-400 text-black" onClick={handleClick}>
  Click Me
</button>

// React Native
<Button onPress={handleClick}>
  Click Me
</Button>
```

### Input
```typescript
// Web
<input 
  type="email" 
  placeholder="Email"
  value={email}
  onChange={e => setEmail(e.target.value)}
/>

// React Native
<Input
  keyboardType="email-address"
  placeholder="Email"
  value={email}
  onChangeText={setEmail}
/>
```

### Gradient
```typescript
// Web
<div className="bg-gradient-to-r from-yellow-400 to-yellow-500">

// React Native
<LinearGradient colors={['#facc15', '#eab308']} start={{x:0,y:0}} end={{x:1,y:0}}>
```

### Icons
```typescript
// Web (lucide-react)
import { Menu, Search, Code } from "lucide-react";
<Menu className="w-6 h-6" />

// React Native
import Icon from 'react-native-vector-icons/Feather';
<Icon name="menu" size={24} color="#fff" />
```

## Icon Name Mapping

| Lucide (Web) | Feather (RN) |
|--------------|--------------|
| Menu | menu |
| Search | search |
| Code | code |
| Users | users |
| Trophy | award |
| Star | star |
| Home | home |
| Bell | bell |
| Settings | settings |
| Mail | mail |
| Key | key |
| Eye | eye |
| EyeOff | eye-off |
| X | x |
| ArrowLeft | arrow-left |
| LogIn | log-in |
| UserPlus | user-plus |
| Briefcase | briefcase |
| GraduationCap | graduation-cap |
| CheckCircle | check-circle |
| ExternalLink | external-link |

## Styling Conversion

### Tailwind to StyleSheet

```typescript
// Tailwind CSS
className="flex items-center justify-between p-6 bg-black rounded-2xl"

// React Native StyleSheet
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 24,
    backgroundColor: '#000',
    borderRadius: 20,
  },
});
```

### Common Conversions

| Tailwind | React Native |
|----------|--------------|
| `flex` | `flexDirection: 'row'` or `'column'` |
| `items-center` | `alignItems: 'center'` |
| `justify-between` | `justifyContent: 'space-between'` |
| `p-6` | `padding: 24` |
| `px-6` | `paddingHorizontal: 24` |
| `py-6` | `paddingVertical: 24` |
| `m-4` | `margin: 16` |
| `bg-black` | `backgroundColor: '#000'` |
| `text-white` | `color: '#fff'` |
| `rounded-2xl` | `borderRadius: 20` |
| `border` | `borderWidth: 1` |
| `font-bold` | `fontWeight: '700'` |
| `text-lg` | `fontSize: 18` |

## Testing Checklist

- [ ] App launches successfully
- [ ] Navigation works (Home → Login → Signup → Jobs → Admissions)
- [ ] All icons display correctly
- [ ] Gradients render properly
- [ ] Buttons are clickable
- [ ] Inputs accept text
- [ ] ScrollView scrolls smoothly
- [ ] Safe areas respect notch/status bar
- [ ] Dark mode works
- [ ] Forms validate input
- [ ] WebView loads Google Forms

## Common Issues & Solutions

### Issue: "Unable to resolve module"
**Solution**: Clear cache
```powershell
npx react-native start --reset-cache
```

### Issue: Icons not showing
**Solution**: 
1. Check `android/app/build.gradle` has vector icons line
2. Rebuild app: `cd android; .\gradlew clean; cd ..; npm run android`

### Issue: Gesture handler errors
**Solution**: Check `App.tsx` wraps app in `GestureHandlerRootView`

### Issue: Metro bundler connection error
**Solution**: 
1. Check firewall isn't blocking port 8081
2. Run `adb reverse tcp:8081 tcp:8081` for Android

## Performance Tips

1. Use `FlatList` for lists with 20+ items
2. Use `React.memo` for pure components
3. Use `useCallback` for event handlers
4. Optimize images (reduce size, use WebP)
5. Avoid anonymous functions in render
6. Use `InteractionManager` for expensive operations

## Build for Production

### Android APK
```powershell
cd android
.\gradlew assembleRelease
# APK location: android\app\build\outputs\apk\release\app-release.apk
```

### Android AAB (for Play Store)
```powershell
cd android
.\gradlew bundleRelease
# AAB location: android\app\build\outputs\bundle\release\app-release.aab
```

### iOS (Mac only)
1. Open `ios/UnderratedCoder.xcworkspace` in Xcode
2. Select "Any iOS Device"
3. Product → Archive
4. Distribute to App Store

## Package.json Scripts

```json
{
  "scripts": {
    "android": "react-native run-android",
    "ios": "react-native run-ios",
    "start": "react-native start",
    "test": "jest",
    "lint": "eslint ."
  }
}
```

## Useful Commands

```powershell
# List connected devices
adb devices                    # Android
xcrun simctl list              # iOS simulators (Mac)

# Reverse proxy for Android
adb reverse tcp:8081 tcp:8081

# Open developer menu
# Android: Shake device or Ctrl+M
# iOS: Cmd+D (Mac)

# Reload app
# Android: RR (double R)
# iOS: Cmd+R (Mac)

# Enable Fast Refresh
# It's enabled by default in React Native 0.61+
```

## Project Size Optimization

1. **Remove unused dependencies**
2. **Enable Hermes** (already default in RN 0.70+)
3. **Optimize images** - use WebP format
4. **Remove console.log in production**
5. **Enable ProGuard** (Android)
6. **Split APKs by architecture**

## Resources

- [React Native Docs](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Vector Icons Directory](https://oblador.github.io/react-native-vector-icons/)
- [React Native Community](https://github.com/react-native-community)

---

**Last Updated**: November 2024
**React Native Version**: 0.73.0
**Tested On**: Windows 11, Android 13+

# React Native CLI Conversion Guide

## Overview
This guide will help you convert your React web app to React Native CLI while maintaining the exact same UI design.

## Prerequisites
1. Node.js installed (v16 or higher)
2. React Native CLI installed globally: `npm install -g react-native-cli`
3. For Android: Android Studio and Android SDK
4. For iOS (Mac only): Xcode

## Step 1: Initialize React Native Project

```bash
npx react-native@latest init UnderratedCoder --template react-native-template-typescript
cd UnderratedCoder
```

## Step 2: Install Required Dependencies

```bash
# Navigation
npm install @react-navigation/native @react-navigation/stack
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler

# UI Components & Icons
npm install react-native-vector-icons
npm install react-native-svg

# Linear Gradient
npm install react-native-linear-gradient

# Additional utilities
npm install react-native-webview  # For Google Forms iframe

# For iOS (Mac only)
cd ios && pod install && cd ..
```

## Step 3: Link Vector Icons (Android)

Add to `android/app/build.gradle`:
```gradle
apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")
```

## Step 4: File Structure

Create this structure in your React Native project:

```
UnderratedCoder/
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
│   ├── assets/
│   │   └── images/
│   └── types/
│       └── navigation.ts
├── App.tsx
└── package.json
```

## Key Differences: Web vs React Native

### HTML to React Native Components

| Web (HTML/JSX) | React Native |
|----------------|--------------|
| `<div>` | `<View>` |
| `<span>`, `<p>`, `<h1>` | `<Text>` |
| `<button>` | `<TouchableOpacity>` or `<Pressable>` |
| `<input>` | `<TextInput>` |
| `<img>` | `<Image>` |
| `<a>` | `<TouchableOpacity>` + navigation |
| CSS classes | StyleSheet or inline styles |
| `onClick` | `onPress` |
| `onChange` | `onChangeText` |

### CSS to React Native Styles

| CSS Property | React Native |
|--------------|--------------|
| `className="..."` | `style={styles.container}` |
| `background-color` | `backgroundColor` |
| `font-size` | `fontSize` |
| `margin-top` | `marginTop` |
| `border-radius` | `borderRadius` |
| Flexbox (similar) | Flexbox (default) |
| `display: flex` | Default behavior |

### Color System

Your app uses:
- Primary: Yellow (#facc15 / oklch(.852 .199 91.936))
- Background: Black (#000)
- Text: White (#fff)
- Gray scale: Various shades

## Step 5: Icon Conversion

Replace `lucide-react` with `react-native-vector-icons`:

```typescript
// Web
import { Menu, Search, Code } from "lucide-react";

// React Native
import Icon from 'react-native-vector-icons/Feather';
// Usage: <Icon name="menu" size={24} color="#fff" />
```

Icon mapping:
- Menu → menu
- Search → search
- Code → code
- Home → home
- User → user
- etc.

## Step 6: Gradient Implementation

```typescript
// Web
<div className="bg-gradient-to-r from-yellow-400 to-yellow-500">

// React Native
import LinearGradient from 'react-native-linear-gradient';
<LinearGradient colors={['#facc15', '#eab308']} start={{x: 0, y: 0}} end={{x: 1, y: 0}}>
```

## Step 7: ScrollView Implementation

All scrollable content needs `ScrollView`:

```typescript
import { ScrollView } from 'react-native';

<ScrollView>
  {/* Your content */}
</ScrollView>
```

## Step 8: Navigation

Use React Navigation Stack:

```typescript
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen name="Jobs" component={Jobs} />
        <Stack.Screen name="Admissions" component={Admissions} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

## Step 9: Dimensions & Responsive Design

```typescript
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const isSmallDevice = width < 375;
```

## Step 10: WebView for Google Forms

```typescript
import WebView from 'react-native-webview';

<WebView
  source={{ uri: 'https://docs.google.com/forms/...' }}
  style={{ flex: 1 }}
/>
```

## Common Pitfalls

1. **No className**: Use `style` prop with StyleSheet
2. **No CSS-in-JS**: Use StyleSheet.create()
3. **Text must be in <Text>**: All text needs `<Text>` wrapper
4. **Images require dimensions**: Set width/height explicitly
5. **No hover states**: Use Pressable with pressed state
6. **SafeArea**: Use SafeAreaView for notched devices
7. **StatusBar**: Use StatusBar component for status bar styling

## Testing

```bash
# Android
npx react-native run-android

# iOS (Mac only)
npx react-native run-ios
```

## Performance Tips

1. Use `FlatList` for long lists instead of `ScrollView`
2. Optimize images with proper sizes
3. Use `React.memo` for component optimization
4. Avoid inline styles in render
5. Use `useCallback` for event handlers

## Next Steps

I'll create starter files for:
1. Main App component with navigation
2. UI components (Button, Input, Card)
3. Screen components (HomeScreen, Login, Signup, Jobs, Admissions)
4. Color system and shared styles

Would you like me to proceed with creating these files?

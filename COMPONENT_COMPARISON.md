# Component Comparison: Web vs React Native

## Complete Code Comparisons

### 1. Button Component

#### Web Version (React + Tailwind)
```tsx
import { Button } from "./components/ui/button";

<Button 
  className="bg-yellow-400 text-black hover:bg-yellow-300 py-5 rounded-2xl text-lg font-bold"
  onClick={() => handleClick()}
>
  Enroll Now
</Button>
```

#### React Native Version
```tsx
import { Button } from './components/ui/Button';

<Button 
  style={styles.enrollButton}
  onPress={() => handleClick()}
>
  Enroll Now
</Button>

const styles = StyleSheet.create({
  enrollButton: {
    backgroundColor: colors.yellow[400],
    paddingVertical: 20,
    borderRadius: 20,
    width: '100%',
  },
});
```

---

### 2. Input Field

#### Web Version
```tsx
<div className="relative">
  <Mail className="w-6 h-6 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
  <input
    type="email"
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="w-full bg-black border-gray-600 text-white placeholder-gray-500 rounded-2xl pl-14 py-5 text-lg"
  />
</div>
```

#### React Native Version
```tsx
import Icon from 'react-native-vector-icons/Feather';
import { Input } from './components/ui/Input';

<Input
  keyboardType="email-address"
  placeholder="Enter your email"
  value={email}
  onChangeText={setEmail}
  icon={<Icon name="mail" size={24} color={colors.gray[400]} />}
/>
```

---

### 3. Card with Gradient

#### Web Version
```tsx
<div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-3xl p-7 shadow-3xl">
  <h2 className="text-black text-xl font-black">Industry Recognized</h2>
  <p className="text-black/80 text-base font-semibold">Professional Certificate</p>
</div>
```

#### React Native Version
```tsx
import LinearGradient from 'react-native-linear-gradient';

<LinearGradient
  colors={[colors.yellow[400], colors.yellow[500], colors.yellow[600]]}
  style={styles.certificateCard}
>
  <Text style={styles.certificateTitle}>Industry Recognized</Text>
  <Text style={styles.certificateSubtitle}>Professional Certificate</Text>
</LinearGradient>

const styles = StyleSheet.create({
  certificateCard: {
    borderRadius: 24,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  certificateTitle: {
    color: colors.black,
    fontSize: 18,
    fontWeight: '900',
  },
  certificateSubtitle: {
    color: colors.black + 'B3',
    fontSize: 16,
    fontWeight: '600',
  },
});
```

---

### 4. Scrollable List

#### Web Version
```tsx
<div className="px-6 mb-10 space-y-6">
  {featuredCourses.map((course) => (
    <div key={course.id} className="bg-gray-900 rounded-3xl p-6 border shadow-2xl">
      <h4 className="text-white text-xl font-black">{course.title}</h4>
      <p className="text-yellow-400 text-base font-bold">{course.category}</p>
    </div>
  ))}
</div>
```

#### React Native Version
```tsx
import { ScrollView, View, Text } from 'react-native';

<ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
  {featuredCourses.map((course) => (
    <View key={course.id} style={styles.courseCard}>
      <Text style={styles.courseTitle}>{course.title}</Text>
      <Text style={styles.courseCategory}>{course.category}</Text>
    </View>
  ))}
</ScrollView>

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  courseCard: {
    backgroundColor: colors.gray[900],
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  courseTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '900',
  },
  courseCategory: {
    color: colors.yellow[400],
    fontSize: 16,
    fontWeight: '700',
  },
});
```

---

### 5. Navigation

#### Web Version
```tsx
import { useState } from "react";

const [currentScreen, setCurrentScreen] = useState<'home' | 'login'>('home');

if (currentScreen === 'login') {
  return <Login onBack={() => setCurrentScreen('home')} />;
}

// Navigation button
<Button onClick={() => setCurrentScreen('login')}>
  Sign In
</Button>
```

#### React Native Version
```tsx
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={Login} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Navigation button in HomeScreen
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <Button onPress={() => navigation.navigate('Login')}>
      Sign In
    </Button>
  );
};
```

---

### 6. Stats Grid

#### Web Version
```tsx
<div className="grid grid-cols-2 gap-5">
  {stats.map((stat, index) => (
    <div key={index} className="bg-gray-900 rounded-2xl p-6 text-center">
      <Users className="w-5 h-5 text-yellow-400" />
      <div className="text-2xl font-black text-white">{stat.number}</div>
      <div className="text-sm text-gray-400">{stat.label}</div>
    </div>
  ))}
</div>
```

#### React Native Version
```tsx
import Icon from 'react-native-vector-icons/Feather';

<View style={styles.statsGrid}>
  {stats.map((stat, index) => (
    <View key={index} style={styles.statCard}>
      <Icon name="users" size={20} color={colors.yellow[400]} />
      <Text style={styles.statNumber}>{stat.number}</Text>
      <Text style={styles.statLabel}>{stat.label}</Text>
    </View>
  ))}
</View>

const styles = StyleSheet.create({
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  statCard: {
    width: '47%',
    backgroundColor: colors.gray[900],
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.white,
  },
  statLabel: {
    fontSize: 14,
    color: colors.gray[400],
    textAlign: 'center',
  },
});
```

---

### 7. Status Bar

#### Web Version
```tsx
<div className="h-8 flex items-center justify-between px-6 bg-black">
  <div className="text-sm font-medium text-white">9:41</div>
  <div className="flex items-center space-x-2">
    <div className="flex space-x-1">
      <div className="w-1 h-3 bg-white/60 rounded-full"></div>
      <div className="w-1 h-3 bg-white/80 rounded-full"></div>
      <div className="w-1 h-3 bg-white rounded-full"></div>
    </div>
  </div>
</div>
```

#### React Native Version
```tsx
import { StatusBar, View, Text } from 'react-native';

// At top of screen component
<StatusBar barStyle="light-content" backgroundColor={colors.black} />

// Optional custom status bar
<View style={styles.statusBar}>
  <Text style={styles.time}>9:41</Text>
  <View style={styles.indicators}>
    <View style={[styles.signal, {opacity: 0.6}]} />
    <View style={[styles.signal, {opacity: 0.8}]} />
    <View style={[styles.signal, {opacity: 1}]} />
  </View>
</View>

const styles = StyleSheet.create({
  statusBar: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    backgroundColor: colors.black,
  },
  time: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.white,
  },
  indicators: {
    flexDirection: 'row',
    gap: 4,
  },
  signal: {
    width: 4,
    height: 12,
    backgroundColor: colors.white,
    borderRadius: 999,
  },
});
```

---

### 8. Form Validation

#### Web Version
```tsx
const [formData, setFormData] = useState({ email: "", password: "" });
const [errors, setErrors] = useState({});

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  // Validation logic
};

<form onSubmit={handleSubmit}>
  <input
    type="email"
    value={formData.email}
    onChange={(e) => setFormData({...formData, email: e.target.value})}
    required
  />
  <button type="submit">Submit</button>
</form>
```

#### React Native Version
```tsx
import { useState } from 'react';
import { View, TouchableOpacity, Text, Alert } from 'react-native';

const [formData, setFormData] = useState({ email: "", password: "" });

const handleSubmit = () => {
  // Validation logic
  if (!formData.email) {
    Alert.alert('Error', 'Please enter your email');
    return;
  }
  // Submit logic
};

<View>
  <Input
    keyboardType="email-address"
    value={formData.email}
    onChangeText={(text) => setFormData({...formData, email: text})}
  />
  <Button onPress={handleSubmit}>Submit</Button>
</View>
```

---

### 9. Conditional Rendering

#### Web Version
```tsx
{isMenuOpen && (
  <div className="absolute inset-0 z-50 bg-black">
    {/* Menu content */}
  </div>
)}
```

#### React Native Version
```tsx
import { Modal } from 'react-native';

<Modal
  visible={isMenuOpen}
  animationType="slide"
  onRequestClose={() => setIsMenuOpen(false)}
>
  <View style={styles.menuContainer}>
    {/* Menu content */}
  </View>
</Modal>

// Or simple conditional
{isMenuOpen && (
  <View style={styles.menuOverlay}>
    {/* Menu content */}
  </View>
)}
```

---

### 10. Image with Fallback

#### Web Version
```tsx
import underratedCoderIcon from 'figma:asset/xyz.png';

<img 
  src={underratedCoderIcon} 
  alt="UnderratedCoder" 
  className="w-full h-full object-contain" 
/>
```

#### React Native Version
```tsx
import { Image } from 'react-native';

// For local images
import Logo from '../assets/images/logo.png';

<Image 
  source={Logo}
  style={styles.logo}
  resizeMode="contain"
/>

// For remote images
<Image 
  source={{ uri: 'https://example.com/logo.png' }}
  style={styles.logo}
  resizeMode="contain"
/>

const styles = StyleSheet.create({
  logo: {
    width: 100,
    height: 100,
  },
});
```

---

## Key Differences Summary

### Event Handlers
- Web: `onClick`, `onChange`, `onSubmit`
- RN: `onPress`, `onChangeText`, custom handlers

### Styling
- Web: className with Tailwind CSS
- RN: style prop with StyleSheet

### Layout
- Web: CSS Flexbox/Grid
- RN: Flexbox by default (no Grid)

### Text
- Web: Any element can contain text
- RN: Text must be in `<Text>` component

### Scrolling
- Web: Automatic overflow scroll
- RN: Must use `<ScrollView>` or `<FlatList>`

### Navigation
- Web: State-based or React Router
- RN: React Navigation with stack/tab navigators

### Images
- Web: `<img>` with src
- RN: `<Image>` with source and explicit dimensions

### Platform APIs
- Web: window, document, localStorage
- RN: AsyncStorage, Dimensions, Platform

---

## Complete File Structure Comparison

### Web App
```
underratedcoder/
├── App.tsx
├── main.tsx
├── index.css
└── components/
    ├── Login.tsx
    ├── Signup.tsx
    ├── Jobs.tsx
    ├── Admissions.tsx
    └── ui/
        ├── button.tsx
        ├── input.tsx
        └── card.tsx
```

### React Native App
```
UnderratedCoder/
├── App.tsx
├── android/
├── ios/
└── src/
    ├── components/
    │   ├── Login.tsx
    │   ├── Signup.tsx
    │   ├── Jobs.tsx
    │   ├── Admissions.tsx
    │   └── ui/
    │       ├── Button.tsx
    │       ├── Input.tsx
    │       ├── Card.tsx
    │       └── Badge.tsx
    ├── screens/
    │   └── HomeScreen.tsx
    ├── navigation/
    │   └── AppNavigator.tsx
    ├── styles/
    │   └── colors.ts
    ├── types/
    │   └── navigation.ts
    └── assets/
        └── images/
```

---

This comparison guide shows exactly how each web component converts to React Native!

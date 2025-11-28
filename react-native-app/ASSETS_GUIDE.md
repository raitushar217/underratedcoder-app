# Assets Guide for React Native

## Image Assets

The web app uses the following image assets that need to be transferred to React Native:

### App Icon/Logo
- **File**: `assets/8784eaeb9ac03123bbccc5056f8120e0aaf05992.png`
- **Usage**: UnderratedCoder logo displayed in:
  - Hero section (Home screen)
  - Menu header
  - App icon
- **RN Location**: Copy to `react-native-app/src/assets/images/underrated-coder-icon.png`

### Expert Profile Image
- **File**: `assets/a0a0221d4d71ec3ece3c48faaf4844484fcb013b.png`
- **Usage**: Placeholder for expert profile images
- **RN Location**: Copy to `react-native-app/src/assets/images/expert-placeholder.png`

## How to Use Images in React Native

### Option 1: Local Images (Recommended)

```typescript
// Import the image
import underratedCoderIcon from '../assets/images/underrated-coder-icon.png';

// Use in component
<Image source={underratedCoderIcon} style={styles.logo} />
```

### Option 2: Remote URLs

```typescript
// For remote images
<Image 
  source={{ uri: 'https://your-cdn.com/image.png' }} 
  style={styles.logo} 
/>
```

### Option 3: Using ImageWithFallback Component

```typescript
import { ImageWithFallback } from '../components/ImageWithFallback';

<ImageWithFallback
  source={require('../assets/images/underrated-coder-icon.png')}
  style={styles.logo}
  fallbackIcon="user" // Feather icon name
/>
```

## Setup Instructions

1. **Create assets directory**:
   ```bash
   mkdir -p react-native-app/src/assets/images
   ```

2. **Copy image files**:
   ```bash
   # From your web app assets folder
   cp assets/8784eaeb9ac03123bbccc5056f8120e0aaf05992.png react-native-app/src/assets/images/underrated-coder-icon.png
   cp assets/a0a0221d4d71ec3ece3c48faaf4844484fcb013b.png react-native-app/src/assets/images/expert-placeholder.png
   ```

3. **Update Metro bundler config** (if needed):
   The default React Native setup already includes image support for `.png`, `.jpg`, `.jpeg`, `.gif` files.

## Image Optimization

For better performance in React Native:

1. **Use appropriate sizes**: Don't use images larger than necessary
2. **Provide @2x and @3x versions** for different screen densities:
   - `image.png` (1x)
   - `image@2x.png` (2x)
   - `image@3x.png` (3x)

3. **Consider using FastImage** for better caching:
   ```bash
   npm install react-native-fast-image
   ```

## Icon Usage

The app uses **Feather icons** from `react-native-vector-icons`:

```typescript
import Icon from 'react-native-vector-icons/Feather';

<Icon name="home" size={24} color={colors.yellow[400]} />
```

### Common Icons in the App:
- `home` - Home navigation
- `code` - Coding/programming
- `book-open` - Courses
- `users` - Community
- `trophy` - Achievements
- `briefcase` - Jobs
- `graduation-cap` - Admissions
- `menu` - Hamburger menu
- `bell` - Notifications
- `sun` / `moon` - Theme toggle
- `mail` - Email
- `key` - Password
- `eye` / `eye-off` - Password visibility
- `check` / `check-circle` - Checkmarks
- `arrow-left` - Back navigation
- `x` - Close

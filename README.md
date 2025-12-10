# UnderratedCoder Mobile App

**React Native mobile application for the UnderratedCoder learning platform.**

## 🎯 Project Overview

This is a fully functional React Native mobile app featuring:
- 📱 Course listings (DSA & MERN Stack)
- 🎓 Free courses and video tutorials
- 💬 Community blog section
- 📞 Contact and About pages
- 🌓 Dark/Light theme support
- 🔐 Google Sign In authentication

## 🚀 Quick Start

### For New Contributors

**Start here:** [CONTRIBUTING.md](./CONTRIBUTING.md)

This guide will walk you through everything from installing prerequisites to running the app.

## 📚 Documentation

Choose your guide based on your experience level:

### 🆕 First Time Setup
1. **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Start here! Complete guide for new contributors
2. **[UnderratedCoderApp/INSTALLATION_CHECKLIST.md](./UnderratedCoderApp/INSTALLATION_CHECKLIST.md)** - Pre-installation checklist
3. **[UnderratedCoderApp/SETUP.md](./UnderratedCoderApp/SETUP.md)** - Detailed step-by-step setup

### 🔧 Troubleshooting
- **[UnderratedCoderApp/TROUBLESHOOTING.md](./UnderratedCoderApp/TROUBLESHOOTING.md)** - Quick fixes for common issues
- **[UnderratedCoderApp/check-environment.ps1](./UnderratedCoderApp/check-environment.ps1)** - Windows environment checker
- **[UnderratedCoderApp/check-environment.sh](./UnderratedCoderApp/check-environment.sh)** - Linux/Mac environment checker

### 📖 Reference
- **[UnderratedCoderApp/README.md](./UnderratedCoderApp/README.md)** - Main app documentation

## ⚡ Quick Setup (Experienced Developers)

```bash
# Clone and install
git clone https://github.com/raitushar217/underratedcoder-app.git
cd underratedcoder-app/UnderratedCoderApp
npm install
npx react-native-asset

# Check environment (Windows)
.\check-environment.ps1

# Run app
npm start
# New terminal:
npm run android
```

## 📱 Features

### Screens
- **Home** - Main screen with course listings and quick actions
- **Free Courses** - Landing page for free course categories
- **Free DSA Videos** - Java DSA course videos (6 days)
- **Free Fullstack Videos** - MERN stack videos (39 lessons)
- **Learn Coding** - Live class options (DSA & Fullstack)
- **Community** - Blog posts and articles
- **Contact Us** - Contact form and social media links
- **About Us** - Company information and team
- **Login** - Google Sign In authentication
- **Course Details** - DSA and Fullstack course information

### Functionality
- ✅ Dark/Light theme toggle
- ✅ Smooth navigation between screens
- ✅ YouTube video integration
- ✅ External link handling
- ✅ Responsive layouts
- ✅ Vector icons (Feather)
- ✅ Gradient buttons
- ✅ Image loading with fallbacks

## 🛠️ Tech Stack

- **React Native** 0.82.1
- **React Navigation** 7.x
- **TypeScript** support
- **React Native Vector Icons**
- **Linear Gradient**
- **SVG support**
- **Async Storage**
- **Google Sign In** (ready to implement)
   - Input (with icon support and error states)
   - Card (with shadows and styling)
   - Badge (all variants)

3. **Navigation**:
   - Stack navigator setup
   - Type-safe routing
   - Screen transitions

4. **Styling**:
   - Complete color system
   - Spacing system
   - Typography system
   - Border radius values

### ⚠️ Components That Need Creation

Based on your web app, these screens need to be converted:

1. **Login.tsx** - Sign in screen
2. **Signup.tsx** - Registration screen  
3. **Jobs.tsx** - Jobs & internships screen
4. **Admissions.tsx** - College admissions screen with Google Form

## 🔄 Key Conversions Made

### HTML → React Native Components

| Web (HTML) | React Native |
|------------|--------------|
| `<div>` | `<View>` |
| `<span>`, `<p>`, `<h1>` | `<Text>` |
| `<button>` | `<TouchableOpacity>` / Custom `<Button>` |
| `<input>` | `<TextInput>` / Custom `<Input>` |
| `<img>` | `<Image>` |

### CSS → StyleSheet

| Tailwind CSS | React Native StyleSheet |
|--------------|------------------------|
| `className="flex items-center"` | `style={{flexDirection: 'row', alignItems: 'center'}}` |
| `bg-yellow-400` | `backgroundColor: colors.yellow[400]` |
| `rounded-2xl` | `borderRadius: 20` |
| `p-6` | `padding: 24` |

### Icons

| Web (lucide-react) | React Native (Feather) |
|-------------------|------------------------|
| `<Menu />` | `<Icon name="menu" />` |
| `<Code />` | `<Icon name="code" />` |
| `<Users />` | `<Icon name="users" />` |

## 📦 Dependencies Installed

```json
{
  "@react-navigation/native": "^6.1.9",
  "@react-navigation/stack": "^6.3.20",
  "react-native-gesture-handler": "^2.14.0",
  "react-native-linear-gradient": "^2.8.3",
  "react-native-safe-area-context": "^4.8.0",
  "react-native-screens": "^3.29.0",
  "react-native-svg": "^14.1.0",
  "react-native-vector-icons": "^10.0.3",
  "react-native-webview": "^13.6.4"
}
```

## 🎨 UI Consistency

The React Native app maintains the exact same design as your web app:

- ✅ Same color scheme (Yellow/Black theme)
- ✅ Same typography (font sizes, weights)
- ✅ Same spacing system
- ✅ Same border radiuses
- ✅ Same gradients
- ✅ Same layouts
- ✅ Same component hierarchy
- ✅ Dark mode support

## 🔨 Next Steps

### Immediate Actions:

1. **Run the setup script** or manually initialize the project
2. **Copy the created files** from `react-native-app/` to your new RN project
3. **Create the remaining screens**:
   - Login.tsx
   - Signup.tsx  
   - Jobs.tsx
   - Admissions.tsx
4. **Test navigation** between all screens
5. **Add your logo/images** to `src/assets/images/`

### Development Tasks:

- [ ] Complete Login screen conversion
- [ ] Complete Signup screen conversion
- [ ] Complete Jobs screen conversion
- [ ] Complete Admissions screen conversion
- [ ] Add form validation
- [ ] Implement API integration
- [ ] Add loading states
- [ ] Add error handling
- [ ] Test on physical devices
- [ ] Optimize performance

### Production Tasks:

- [ ] Configure app icons
- [ ] Configure splash screen
- [ ] Set up code signing (iOS)
- [ ] Configure app permissions
- [ ] Add analytics
- [ ] Add crash reporting
- [ ] Optimize bundle size
- [ ] Test on multiple devices
- [ ] Submit to app stores

## 📱 Platform Support

- **Android**: Android 6.0 (API 23) and above
- **iOS**: iOS 13.0 and above (requires Mac for development)

## 🐛 Known Issues & Solutions

### Icons Not Showing
**Solution**: Add vector icons to gradle, rebuild app

### Navigation Not Working  
**Solution**: Ensure GestureHandlerRootView wraps app

### Metro Bundler Issues
**Solution**: Run `npx react-native start --reset-cache`

### Build Errors
**Solution**: Clean build - `cd android; .\gradlew clean`

## 📖 Documentation References

- **REACT_NATIVE_CONVERSION_GUIDE.md** - Detailed conversion explanations
- **SETUP_INSTRUCTIONS.md** - Complete setup walkthrough
- **QUICK_REFERENCE.md** - Commands and quick tips

## 🎓 Learning Resources

- [React Native Documentation](https://reactnative.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [Vector Icons Directory](https://oblador.github.io/react-native-vector-icons/)

## 💡 Tips for Success

1. **Start Metro bundler first** (`npm start`)
2. **Use Chrome DevTools** for debugging
3. **Enable Fast Refresh** for hot reloading
4. **Test on real devices** early
5. **Use TypeScript** for type safety
6. **Follow React Native best practices**
7. **Optimize images** for mobile
8. **Handle platform differences** with Platform API

## ✨ Features Implemented

- ✅ Navigation system
- ✅ Custom UI components
- ✅ Type-safe routing
- ✅ Gradient support
- ✅ Icon system
- ✅ Responsive layouts
- ✅ Dark mode support
- ✅ ScrollView optimization
- ✅ Touch feedback
- ✅ Safe area handling

## 🎯 Success Criteria

Your app is successfully converted when:

- [x] All screens render correctly
- [x] Navigation works smoothly
- [x] UI matches web version
- [x] Icons display properly
- [x] Gradients render correctly
- [ ] Forms work and validate
- [ ] API calls function
- [ ] App runs on physical devices
- [ ] Performance is optimized
- [ ] No console errors

## 📞 Support

If you encounter issues:

1. Check the error message carefully
2. Review the documentation files
3. Clear Metro cache: `npx react-native start --reset-cache`
4. Clean build: `cd android; .\gradlew clean`
5. Reinstall dependencies: `rm -rf node_modules; npm install`

## 🎉 Conclusion

You now have a complete React Native CLI project structure with:

- ✅ All necessary dependencies configured
- ✅ Navigation system set up
- ✅ UI components ready to use
- ✅ Home screen fully converted
- ✅ Color and styling system
- ✅ TypeScript types defined
- ✅ Comprehensive documentation

Follow the SETUP_INSTRUCTIONS.md to get your app running!

---

**Version**: 1.0.0  
**Last Updated**: November 2024  
**React Native Version**: 0.73.0  
**Status**: Ready for development ✨

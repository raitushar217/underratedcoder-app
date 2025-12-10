# 🚀 Getting Started - For New Contributors

Welcome! This guide will help you get the UnderratedCoder app running on your machine.

## ⏱️ Time Required
- **First-time setup:** 30-60 minutes
- **Subsequent runs:** 2-5 minutes

## 📖 Choose Your Path

### 🏃 Path 1: Quick Start (Experienced Developers)
If you're familiar with React Native:

```bash
git clone https://github.com/raitushar217/underratedcoder-app.git
cd underratedcoder-app/UnderratedCoderApp
npm install
npx react-native-asset
npm start
# In another terminal:
npm run android
```

### 📚 Path 2: Guided Setup (New to React Native)
Follow these in order:

1. **[INSTALLATION_CHECKLIST.md](./UnderratedCoderApp/INSTALLATION_CHECKLIST.md)** 
   - Check what you need to install
   - Verify your environment

2. **[SETUP.md](./UnderratedCoderApp/SETUP.md)**
   - Detailed step-by-step setup
   - Environment configuration
   - Creating emulators

3. **[TROUBLESHOOTING.md](./UnderratedCoderApp/TROUBLESHOOTING.md)**
   - If something goes wrong
   - Common error solutions

## ❓ Having Issues?

### Run Environment Check First

**Windows:**
```powershell
cd UnderratedCoderApp
.\check-environment.ps1
```

**Mac/Linux:**
```bash
cd UnderratedCoderApp
bash check-environment.sh
```

This will tell you exactly what's missing.

## 🎯 What You Need

### Minimum Requirements
- **Node.js 18+** - [Download](https://nodejs.org/)
- **Java JDK 17+** - [Download](https://adoptium.net/)
- **Android Studio** - [Download](https://developer.android.com/studio)
- **10 GB free disk space**

### Skills Needed
- Basic command line usage
- Basic Git knowledge
- No React Native experience needed!

## 📱 Expected Result

When everything works, you'll see:
- Metro bundler running in terminal
- App launches on emulator/device
- Home screen with UnderratedCoder logo
- Working navigation menu
- Proper icons (not boxes)

## 🐛 Most Common Issues

### 1. Icons show as boxes
```bash
npx react-native-asset
npm run android
```

### 2. Build fails - SDK not found
```bash
cd android
echo sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk > local.properties
cd ..
```

### 3. Metro won't start
```bash
npm start -- --reset-cache
```

### 4. No devices found
```bash
adb devices
adb kill-server
adb start-server
```

See [TROUBLESHOOTING.md](./UnderratedCoderApp/TROUBLESHOOTING.md) for more.

## 📂 Project Structure

```
underratedcoder-app/
└── UnderratedCoderApp/          # Main app directory
    ├── src/
    │   ├── assets/              # Images, icons
    │   ├── components/          # Reusable components
    │   ├── screens/            # App screens
    │   ├── navigation/         # Navigation setup
    │   └── styles/            # Global styles
    ├── android/                # Android native code
    ├── SETUP.md               # Detailed setup guide
    ├── TROUBLESHOOTING.md     # Problem solutions
    └── check-environment.ps1  # Environment checker
```

## 💻 Development Workflow

1. **Pull latest code:**
   ```bash
   git pull origin main
   ```

2. **Install new dependencies (if any):**
   ```bash
   npm install
   npx react-native-asset
   ```

3. **Start development:**
   ```bash
   npm start
   # New terminal:
   npm run android
   ```

4. **Make changes:**
   - Edit files in `src/`
   - App auto-reloads with changes
   - Press `R` twice to manual reload

5. **Commit your work:**
   ```bash
   git add .
   git commit -m "Your message"
   git push
   ```

## 🎓 Learning Resources

### React Native
- [Official Docs](https://reactnative.dev/docs/getting-started)
- [React Native Express](https://www.reactnative.express/)

### React Navigation
- [Documentation](https://reactnavigation.org/docs/getting-started)

### JavaScript/ES6
- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

## 🤝 Contributing

1. Create a feature branch
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes

3. Test thoroughly
   ```bash
   npm run android
   # Test on both emulator and physical device if possible
   ```

4. Commit with clear message
   ```bash
   git commit -m "Add: brief description of changes"
   ```

5. Push and create pull request
   ```bash
   git push origin feature/your-feature-name
   ```

## 📞 Getting Help

1. **Check documentation first:**
   - [INSTALLATION_CHECKLIST.md](./UnderratedCoderApp/INSTALLATION_CHECKLIST.md)
   - [SETUP.md](./UnderratedCoderApp/SETUP.md)
   - [TROUBLESHOOTING.md](./UnderratedCoderApp/TROUBLESHOOTING.md)

2. **Run environment check:**
   ```bash
   .\check-environment.ps1  # Windows
   bash check-environment.sh  # Mac/Linux
   ```

3. **Search existing issues:**
   - [React Native Issues](https://github.com/facebook/react-native/issues)
   - [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)

4. **Still stuck?**
   - Create detailed issue with:
     - Your OS and versions
     - Error messages
     - Steps to reproduce
     - Output of environment check script

## ✅ Success Checklist

Before considering your setup complete:

- [ ] Metro bundler starts without errors
- [ ] App builds and installs successfully
- [ ] App launches on emulator/device
- [ ] All icons display correctly
- [ ] Navigation between screens works
- [ ] Images load properly
- [ ] No crash on startup

## 🎉 Ready to Code!

Once your environment is set up and the app runs successfully, you're ready to start contributing!

Check the project's issues for beginner-friendly tasks or reach out to the maintainers.

Happy coding! 💻✨

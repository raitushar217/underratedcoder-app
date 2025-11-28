import React, { createContext, useState, useContext } from 'react';
import { colors } from '../styles/colors';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const theme = {
    bg: isDarkMode ? colors.black : colors.white,
    cardBg: isDarkMode ? colors.gray[900] : colors.gray[100],
    text: isDarkMode ? colors.white : colors.black,
    textSecondary: isDarkMode ? colors.gray[400] : colors.gray[600],
    border: isDarkMode ? colors.gray[700] : colors.gray[300],
    statusBar: isDarkMode ? 'light-content' : 'dark-content',
  };

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

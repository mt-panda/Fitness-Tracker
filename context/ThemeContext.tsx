import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  colorScheme,
  darkColorScheme,
  lightColorScheme,
} from "../styles/theme";

const ThemeContext = createContext<{
  theme: colorScheme;
  toggleTheme: () => void;
}>({ theme: lightColorScheme, toggleTheme: () => {} });

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isDark, setIsDark] = useState(false);

  // Load theme preference when app starts
  useEffect(() => {
    const loadTheme = async () => {
      const saved = await AsyncStorage.getItem("isDark");
      if (saved !== null) {
        setIsDark(saved === "true");
      }
    };
    loadTheme();
  }, []);

  // Toggle and save theme
  const toggleTheme = async () => {
    const newValue = !isDark;
    setIsDark(newValue);
    await AsyncStorage.setItem("isDark", newValue ? "true" : "false");
    console.log("Theme saved:", newValue ? "Dark" : "Light");
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: isDark ? darkColorScheme : lightColorScheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

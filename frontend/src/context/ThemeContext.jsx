import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    // Remove old theme classes
    document.body.classList.remove("light", "dark", "custom");

    // Add current theme class
    document.body.classList.add(theme);

    // Smooth transition
    document.body.style.transition =
      "background-color 0.3s ease, color 0.3s ease";

    // Save theme
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

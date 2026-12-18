import {createContext, useContext, useRef, useState, useEffect} from "react";

import {animateTheme} from "./animateTheme.js";

const ThemeContext = createContext(undefined);

export const ThemeProvider = ({children}) => {
  const [theme, setTheme] = useState("dark");

  // Initialize theme from localStorage or default to dark
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";

    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  const cancel = useRef();
  useEffect(() => () => cancel.current?.(), []);

  const toggleTheme = (event) => {
    cancel.current?.();
    const dark = theme !== 'dark';
    cancel.current = animateTheme(event.currentTarget, dark, () => applyTheme(dark ? 'dark' : 'light'));
  };

  const changeTheme = (newTheme) => {
    cancel.current?.();
    applyTheme(newTheme);
  };

  const applyTheme = (newTheme) => {
    if (newTheme !== "dark" && newTheme !== "light") return;
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <ThemeContext.Provider value={{theme, toggleTheme, changeTheme}}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

import { useMemo, useState } from "react";
import ThemeContext from "./ThemeContext";

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light"); // "light" or "dark"

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const styles = useMemo(() => {
    const isDark = theme === "dark";
    return {
      page: {
        minHeight: "100vh",
        padding: "40px",
        textAlign: "center",
        backgroundColor: isDark ? "#111" : "#f5f5f5",
        color: isDark ? "#fff" : "#111",
        transition: "0.2s ease",
      },
      card: {
        display: "inline-block",
        padding: "20px 24px",
        borderRadius: "12px",
        backgroundColor: isDark ? "#1e1e1e" : "#ffffff",
        boxShadow: "0 10px 25px rgba(0,0,0,0.10)",
        transition: "0.2s ease",
      },
      button: {
        marginTop: "14px",
        padding: "10px 16px",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        backgroundColor: isDark ? "#ffffff" : "#111111",
        color: isDark ? "#111111" : "#ffffff",
      },
      badge: {
        display: "inline-block",
        marginTop: "10px",
        padding: "6px 10px",
        borderRadius: "999px",
        backgroundColor: isDark ? "#333" : "#eee",
        fontSize: "14px",
      },
    };
  }, [theme]);

  const value = useMemo(() => {
    return { theme, toggleTheme, styles };
  }, [theme, styles]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;

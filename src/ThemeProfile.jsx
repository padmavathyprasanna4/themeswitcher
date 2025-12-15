import { useContext } from "react";
import ThemeContext from "./ThemeContext";

const ThemeProfile = () => {
  const ctx = useContext(ThemeContext);

  if (!ctx) {
    return <p>ThemeProfile must be used inside ThemeProvider.</p>;
  }

  const { theme, toggleTheme, styles } = ctx;

  return (
    <div style={styles.card}>
      <h2>Theme Switcher</h2>
      <p>Click the button to toggle theme.</p>

      <div style={styles.badge}>
        Current Theme: <b>{theme.toUpperCase()}</b>
      </div>

      <button style={styles.button} onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
};

export default ThemeProfile;

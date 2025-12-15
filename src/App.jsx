import { useContext } from "react";
import ThemeProvider from "./ThemeProvider";
import ThemeProfile from "./ThemeProfile";
import ThemeContext from "./ThemeContext";

const Page = () => {
  const { styles } = useContext(ThemeContext);
  return (
    <div style={styles.page}>
      <h1>Mini Project 1</h1>
      <ThemeProfile />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Page />
    </ThemeProvider>
  );
}

export default App;

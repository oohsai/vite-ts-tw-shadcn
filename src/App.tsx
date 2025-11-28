import "./App.css";
import { ThemeProvider } from "./components/theme-provider";

function App() {
  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        Hey
      </ThemeProvider>
    </>
  );
}

export default App;

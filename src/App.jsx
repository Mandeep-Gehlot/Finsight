import { useContext, useEffect } from "react";
import { FinanceContext, FinanceProvider } from "./context/FinanceContext";
import Dashboard from "./pages/Dashboard";
import "./index.css";

function AppInner() {
  const { darkMode } = useContext(FinanceContext);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);
  return <Dashboard />;
}

function App() {
  return (
    <FinanceProvider>
      <AppInner />
    </FinanceProvider>
  );
}

export default App;

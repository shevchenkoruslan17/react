import { ThemeProvider, useTheme } from "./context/ThemeContext";
import Header from "./components/header/Header.tsx";
import Main from "./components/main/Main.tsx";

const AppContent = () => {
    const { theme } = useTheme();

    return (
        <div className={`app ${theme}`}>
            <Header />
            <Main />
        </div>
    );
};

function App() {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
}

export default App;
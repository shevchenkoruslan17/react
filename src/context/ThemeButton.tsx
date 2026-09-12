import { useTheme } from "../context/ThemeContext";

const ThemeButton = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button onClick={toggleTheme}>
            Current theme: {theme}
        </button>
    );
};

export default ThemeButton;
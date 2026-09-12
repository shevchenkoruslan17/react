import { useTheme} from "../../context/ThemeContext.tsx";

const CardContent = () => {
    const { theme } = useTheme();

    return (
        <div>
            <h3>Card</h3>

            <p>
                Current application theme: {theme}
            </p>
        </div>
    );
};

export default CardContent;
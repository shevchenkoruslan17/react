
import { Link } from 'react-router-dom';
import './Menu.css';

const Menu = () => {
    return (
        <nav className="menu">
            <Link to="/users/jsonplaceholder">
                Users JSONPlaceholder
            </Link>

            <Link to="/users/dummyjson">
                Users DummyJSON
            </Link>

            <Link to="/posts/jsonplaceholder">
                Posts JSONPlaceholder
            </Link>

            <Link to="/posts/dummyjson">
                Posts DummyJSON
            </Link>

            <Link to="/comments/jsonplaceholder">
                Comments JSONPlaceholder
            </Link>
        </nav>
    );
};

export default Menu;

import { NavLink } from 'react-router-dom';
import './Menu.css';

const Menu = () => {
    return (
        <nav className="menu">
            <NavLink to="/users/jsonplaceholder">
                Users JSONPlaceholder
            </NavLink>

            <NavLink to="/users/dummyjson">
                Users DummyJSON
            </NavLink>

            <NavLink to="/posts/jsonplaceholder">
                Posts JSONPlaceholder
            </NavLink>

            <NavLink to="/posts/dummyjson">
                Posts DummyJSON
            </NavLink>

            <NavLink to="/comments/jsonplaceholder">
                Comments JSONPlaceholder
            </NavLink>

            <NavLink to="/comments/dummyjson">
                Comments DummyJSON
            </NavLink>
        </nav>
    );
};

export default Menu;
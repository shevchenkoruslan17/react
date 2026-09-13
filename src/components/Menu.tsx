import {Link} from "react-router-dom";//імпортує компонент Link з бібліотеки react-router-dom.

const Menu = () => {//створює функціональний React-компонент Menu
    return (
        <div>   //створює контейнер div, у якому знаходиться все меню.
            <ul>  //створює невпорядкований список.
                <li><Link to={'/'}>home</Link></li>
                <li><Link to={'/login'}>login</Link></li>   //створює пункт меню login
                <li><Link to={'/auth/resources'}>resources</Link></li>   //створює пункт меню resources.
            </ul>
            <hr/>//додає горизонтальну лінію.

        </div>
    );
};

export default Menu;
//Menu — це компонент навігаційного меню. Він використовує Link з react-router-dom, щоб користувач міг переходити між маршрутами
// /, /login та /auth/resources без перезавантаження всієї сторінки.
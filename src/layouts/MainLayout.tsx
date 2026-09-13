import {Outlet} from "react-router-dom";//імпортує компонент Outlet з бібліотеки react-router-dom.
import Menu from "../components/Menu.tsx"//імпортує створений раніше компонент Menu.

export const MainLayout = () => { //створює функціональний компонент MainLayout і одразу експортує його.
    return (
        <>
            <Menu/>//відображає компонент Menu.
            <Outlet/>//створює місце для відображення дочірнього маршруту.
        </>
    );
};

//Menu відповідає за навігацію, а Outlet — за відображення конкретної сторінки відповідно до маршруту
import {createBrowserRouter} from "react-router-dom"; //імпортує функцію createBrowserRouter з бібліотеки react-router-dom
import {MainLayout} from "../layouts/MainLayout.tsx"; //імпортує компонент MainLayout
import {HomePage} from "../pages/HomePage.tsx"; //імпортує компонент HomePage
import {LoginPage} from "../pages/LoginPage.tsx"; //імпортує компонент LoginPage
import {AuthResourcesPage} from "../pages/AuthResourcesPage.tsx";  //імпортує компонент AuthResourcesPage


export const routes = createBrowserRouter([ //створює маршрутизатор за допомогою createBrowserRouter і зберігає його у змінній routes
    {
        path: '/', element: <MainLayout/>, children: [
            {index: true, element: <HomePage/>},
            {path: 'login', element: <LoginPage/>},
            {path: '/auth/resources', element: <AuthResourcesPage/>},
        ]
    }
]);
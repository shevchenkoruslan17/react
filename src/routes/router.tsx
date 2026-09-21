import {createBrowserRouter} from "react-router";
// Імпортуємо createBrowserRouter.
// createBrowserRouter функція React Router яка створює систему маршрутизації.
// Вона отримує масив об'єктів де ми описуємо всі маршрути нашого застосунку.

import App from "../App.tsx";
// Імпортуємо компонент App.
// App буде батьківським компонентом для наших дочірніх сторінок.

import {UsersPage} from "../pages/UsersPage.tsx";
// Імпортуємо сторінку користувачів.Вона буде показуватися коли URL відповідає:/users

import {PostsPage} from "../pages/PostsPage.tsx";
// Імпортуємо сторінку posts.
// Вона буде показуватися за адресою:/posts

import {CommentsPage} from "../pages/CommentsPage.tsx";
// Імпортуємо сторінку comments.
// Вона буде показуватися за адресою:/comments

import {ComplexPage} from "../pages/ComplexPage.tsx";
// Імпортуємо ComplexPage.
// Вона буде показуватися за адресою:/complex

export const routes = createBrowserRouter([
    // Створюємо router за допомогою createBrowserRouter().
    // createBrowserRouter() отримує масив маршрутів.
    // export дозволяє використовувати routes в інших файлах

    {
        path: "/",
        // Це головний, кореневий маршрут.
        // Тобто батьківський маршрут
        // відповідає кореню сайту.

        element: <App/>,
        // App є батьківським компонентом
        // для дочірніх маршрутів.

        children: [
            // children — дочірні маршрути.
            {
                path: 'users',
                element: <UsersPage/>
            },
            {
                path: 'posts',
                element: <PostsPage/>
            },
            {
                path: 'comments',
                element: <CommentsPage/>
            },
            {
                path: 'complex',
                element: <ComplexPage/>
            },
        ]
    }
]);


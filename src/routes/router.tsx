import {createBrowserRouter} from "react-router";
// Імпортуємо createBrowserRouter з React Router.
// createBrowserRouter створює систему маршрутизації застосунку.
// Функція отримує масив об'єктів, у яких описані всі маршрути.

import App from "../App.tsx";
// Імпортуємо компонент App.
// App є батьківським компонентом для дочірніх сторінок.
// Через <Outlet /> всередині App буде відображатися
// активна дочірня сторінка.

import {UsersPage} from "../pages/UsersPage.tsx";
// Імпортуємо сторінку користувачів.
// Вона буде відображатися за адресою /users.

import {PostsPage} from "../pages/PostsPage.tsx";
// Імпортуємо сторінку постів.
// Вона буде відображатися за адресою /posts.

import {CommentsPage} from "../pages/CommentsPage.tsx";
// Імпортуємо сторінку коментарів.
// Вона буде відображатися за адресою /comments.

import {ComplexPage} from "../pages/ComplexPage.tsx";
// Імпортуємо ComplexPage.
// Вона буде відображатися за адресою /complex.

export const routes = createBrowserRouter([
    // Створюємо router за допомогою createBrowserRouter().
    // createBrowserRouter отримує масив об'єктів маршрутів.
    // export дозволяє використовувати routes в інших файлах,
    // наприклад у main.tsx через RouterProvider.

    {
        path: "/",
        // "/" — кореневий маршрут застосунку.
        // Він є батьківським маршрутом для всіх дочірніх маршрутів.

        element: <App/>,
        // App — батьківський компонент маршруту.
        // Він містить <Outlet />, у який React Router
        // вставляє активний дочірній маршрут.

        children: [
            // children містить масив дочірніх маршрутів.
            // Кожен дочірній маршрут має власний URL
            // та React-компонент, який потрібно відобразити.

            {
                path: 'users',
                // Дочірній маршрут /users.
                // При переході на /users буде відображено UsersPage.

                element: <UsersPage/>
                // Компонент сторінки користувачів.
            },
            {
                path: 'posts',
                // Дочірній маршрут /posts.

                element: <PostsPage/>
                // Компонент сторінки постів.
            },
            {
                path: 'comments',
                // Дочірній маршрут /comments.

                element: <CommentsPage/>
                // Компонент сторінки коментарів.
            },
            {
                path: 'complex',
                // Дочірній маршрут /complex.

                element: <ComplexPage/>
                // Компонент комплексної сторінки.
            },
        ]
    }
]);
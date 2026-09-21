import {createRoot} from 'react-dom/client'
// Імпортуємо createRoot з React.
// createRoot використовується для створення
// кореня React-застосунку.

import './index.css'
// Підключаємо CSS-стилі.

import {Provider} from "react-redux";
// Імпортуємо Provider з react-redux.
// Provider потрібен для того,
// щоб передати Redux store всім React-компонентам
// усередині нього.
// Завдяки Provider наші компоненти можуть використовувати:
// useAppDispatch()
// useAppSelector()
// і працювати з Redux.

import {RouterProvider} from "react-router";
// Імпортуємо RouterProvider.
// RouterProvider підключає створений router
// до React-застосунку.

import {routes} from "./routes/router.tsx";
// Імпортуємо routes з нашого router.tsx.

import {store} from "./redux/store.ts";
// Імпортуємо Redux store.
// store — це центральне сховище стану застосунку.
// У ньому знаходяться наші slices:

createRoot(document.getElementById('root')!)
    //повертає HTML-елемент.
    //createRoot() створює React root,
    //через який React буде керувати застосунком.
    .render(
        // "Відображає цей JSX у створеному React root."

        <Provider store={store}>
            <RouterProvider router={routes}/>
        </Provider>
        // Усе, що знаходиться всередині Provider,
        // має доступ до Redux store.
        //RouterProvider підключає наш router
        // Provider обгортає весь наш застосунок
    );

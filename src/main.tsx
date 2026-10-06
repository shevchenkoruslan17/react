import {createRoot} from 'react-dom/client'
// Імпортуємо createRoot з React.
// createRoot використовується для створення кореня React-застосунку.

import './index.css'
// Підключаємо глобальні CSS-стилі застосунку.

import {Provider} from "react-redux";
// Імпортуємо Provider з react-redux.
// Provider передає Redux store всім React-компонентам,
// які знаходяться всередині нього.
// Завдяки Provider компоненти можуть використовувати:
// useAppDispatch()
// useAppSelector()
// та працювати зі станом Redux.

import {RouterProvider} from "react-router";
// Імпортуємо RouterProvider.
// Він підключає налаштований router до React-застосунку
// та відповідає за відображення потрібних сторінок
// відповідно до поточного URL.

import {routes} from "./routes/router.tsx";
// Імпортуємо налаштований router з файлу router.tsx.
// Він містить маршрути нашого застосунку.

import {store} from "./redux/store.ts";
// Імпортуємо Redux store.
// store — це центральне сховище стану застосунку.
// У ньому зберігається стан усіх підключених slices.

// Знаходимо HTML-елемент з id="root".
// Саме в цей елемент React буде монтувати весь застосунок.
const rootElement = document.getElementById('root')!;

// Створюємо React root.
// Через нього React буде керувати відображенням застосунку.
createRoot(rootElement)
    // render() відображає React-компоненти всередині створеного root.
    .render(
        // Provider робить Redux store доступним
        // для всіх компонентів усередині нього.
        <Provider store={store}>
            // RouterProvider підключає маршрути
            // та забезпечує навігацію між сторінками застосунку.
            <RouterProvider router={routes}/>
        </Provider>
    );

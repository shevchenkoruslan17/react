import {createRoot} from 'react-dom/client' //Імпортує функцію createRoot з пакета react-dom/client
import './index.css' //Підключає файл глобальних стилів index.css
import {RouterProvider} from "react-router-dom"; //Імпортує компонент RouterProvider з react-router-dom
import {routes} from "./router/router.tsx"; //Імпортує  routes з файлу router.tsx

createRoot(document.getElementById('root')!)
    .render(<RouterProvider router={routes}/>); //Запускає React Router з конфігурацією routes
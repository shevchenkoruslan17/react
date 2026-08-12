import { createBrowserRouter } from "react-router";
import { MainLayout } from "../layouts/MainLayout";
import { UsersComponent } from "../components/users-component/UsersComponent";
import { CartsComponent } from "../components/carts-component/CartsComponent";

export const routes = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                path: 'users',
                element: <UsersComponent />
            },
            {
                path: 'users/:id/carts',
                element: <CartsComponent />
            }
        ]
    }
]);
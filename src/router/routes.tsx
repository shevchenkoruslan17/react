import {createBrowserRouter} from "react-router-dom";
import Layout from "../layouts/Layout.tsx";
import HomePage from "../pages/HomePage.tsx";
import UsersPage from "../pages/UsersPage.tsx";
import PostsPage from "../pages/PostsPage.tsx";
import SingLeUserDetailsPage from "../pages/SingLeUserDetailsPage.tsx";

 export const routes = createBrowserRouter([
    {path:'', element:<Layout/>,
        children:[
            {index:true, element:<HomePage/>},// аналог path:''
            {path:'users', element:<UsersPage/>, children:[
                    {path:'posts/:userId', element:<PostsPage/>}
                ]},
            {path: 'users/detalis', element: <SingLeUserDetailsPage/>},
            {path:'posts', element:<PostsPage/>}

        ]}
])
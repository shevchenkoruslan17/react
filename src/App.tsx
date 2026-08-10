
import { Routes, Route } from 'react-router-dom';
import Menu from './components/menu/Menu.tsx';

import UsersJsonPlaceholder from './Models/UsersJsonPlaceholder.tsx';
import UsersDummyJson from './Models/UsersDummyJson';
import PostsJsonPlaceholder from './Models/PostsJsonPlaceholder';
import PostsDummyJson from './Models/PostsDummyJson';
import CommentsJsonPlaceholder from './Models/CommentsJsonPlaceholder';

function App() {
    return (
        <>
            <Menu />

            <Routes>
                <Route
                    path="/users/jsonplaceholder"
                    element={<UsersJsonPlaceholder/>}
                />

                <Route
                    path="/users/dummyjson"
                    element={<UsersDummyJson/>}
                />

                <Route
                    path="/posts/jsonplaceholder"
                    element={<PostsJsonPlaceholder/>}
                />

                <Route
                    path="/posts/dummyjson"
                    element={<PostsDummyJson/>}
                />

                <Route
                    path="/comments/jsonplaceholder"
                    element={<CommentsJsonPlaceholder/>}
                />
            </Routes>
        </>
    );
}

export default App;

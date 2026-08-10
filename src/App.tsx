
import { Routes, Route } from 'react-router-dom';
import Menu from './components/menu/Menu';

import UsersJsonPlaceholder from './Models/users/UsersJsonPlaceholder';
import UsersDummyJson from './Models/users/UsersDummyJson';

import PostsJsonPlaceholder from './Models/posts/PostsJsonPlaceholder';
import PostsDummyJson from './Models/posts/PostsDummyJson';

import CommentsJsonPlaceholder from './Models/comments/CommentsJsonPlaceholder';
import CommentsDummyJson from './Models/comments/CommentsDummyJson';

const App = () => {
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

                <Route
                    path="/comments/dummyjson"
                    element={<CommentsDummyJson/>}
                />

                <Route
                    path="*"
                    element={<h1>404 — Page not found</h1>}
                />
            </Routes>
        </>
    );
};

export default App;
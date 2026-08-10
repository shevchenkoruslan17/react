import { useEffect, useState } from 'react';
import DataList from '../../components/DataList/DataList';
import { getJsonPlaceholderPosts } from '../../services/jsonplaceholder.service';
import type { Post } from '../../Model/Post';

const PostsJsonPlaceholder = () => {
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        getJsonPlaceholderPosts()
            .then(setPosts)
            .catch(console.error);
    }, []);

    return (
        <div>
            <h1>Posts JSONPlaceholder</h1>
            <DataList data={posts} />
        </div>
    );
};

export default PostsJsonPlaceholder;
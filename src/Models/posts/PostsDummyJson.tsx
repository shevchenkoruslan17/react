import { useEffect, useState } from 'react';
import DataList from '../../components/DataList/DataList';
import { getDummyJsonPosts } from '../../services/dummyjson.service';

const PostsDummyJson = () => {
    const [posts, setPosts] = useState<unknown[]>([]);

    useEffect(() => {
        getDummyJsonPosts()
            .then(setPosts)
            .catch(console.error);
    }, []);

    return (
        <div>
            <h1>Posts DummyJSON</h1>
            <DataList data={posts} />
        </div>
    );
};

export default PostsDummyJson;
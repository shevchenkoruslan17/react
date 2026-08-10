
import { useEffect, useState } from 'react';
import DataList from '../../components/DataList/DataList';
import { getJsonPlaceholderComments } from '../../services/jsonplaceholder.service';
import type { Comment } from '../../Model/Comment';

const CommentsJsonPlaceholder = () => {
    const [comments, setComments] = useState<Comment[]>([]);

    useEffect(() => {
        getJsonPlaceholderComments()
            .then(setComments)
            .catch(console.error);
    }, []);

    return (
        <div>
            <h1>Comments JSONPlaceholder</h1>
            <DataList data={comments} />
        </div>
    );
};

export default CommentsJsonPlaceholder;
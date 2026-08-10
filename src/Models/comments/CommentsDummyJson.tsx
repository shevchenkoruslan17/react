import { useEffect, useState } from 'react';
import DataList from '../../components/DataList/DataList';
import { getDummyJsonComments } from '../../services/dummyjson.service';

const CommentsDummyJson = () => {
    const [comments, setComments] = useState<unknown[]>([]);

    useEffect(() => {
        getDummyJsonComments()
            .then(setComments)
            .catch(console.error);
    }, []);

    return (
        <div>
            <h1>Comments DummyJSON</h1>
            <DataList data={comments} />
        </div>
    );
};

export default CommentsDummyJson;
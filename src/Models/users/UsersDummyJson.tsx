import { useEffect, useState } from 'react';
import DataList from '../../components/DataList/DataList';
import { getDummyJsonUsers } from '../../services/dummyjson.service';

const UsersDummyJson = () => {
    const [users, setUsers] = useState<unknown[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const data = await getDummyJsonUsers();
                setUsers(data);
            } catch {
                setError('Помилка завантаження користувачів');
            }
        };

        loadUsers();
    }, []);

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h1>Users DummyJSON</h1>
            <DataList data={users} />
        </div>
    );
};

export default UsersDummyJson;
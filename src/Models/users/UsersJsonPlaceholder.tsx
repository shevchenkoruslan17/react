import { useEffect, useState } from 'react';
import DataList from '../../components/datalist/DataList';
import { getJsonPlaceholderUsers } from '../../services/jsonplaceholder.service';
import type { User } from '../../Model/User';

const UsersJsonPlaceholder = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const data = await getJsonPlaceholderUsers();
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
            <h1>Users JSONPlaceholder</h1>
            <DataList data={users} />
        </div>
    );
};

export default UsersJsonPlaceholder;
import { useNavigate } from "react-router";
import type { IUser } from "../../models/IUser.ts";

type Props = {
    user: IUser;
};

export const UserComponent = ({ user }: Props) => {
    const navigate = useNavigate();

    return (
        <div>
            {user.firstName}: {user.email}

            <button onClick={() => navigate(`/users/${user.id}/carts`)}>
                click me
            </button>
        </div>
    );
};
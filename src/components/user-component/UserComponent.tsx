import type { FC } from "react";
import type { IUser } from "../../models/IUser.ts";

type Props = {
    user: IUser;
    onUserClick: (userId: number) => void;
};

export const UserComponent: FC<Props> = ({ user, onUserClick }) => {

    return (
        <div className={"my-5"}>
            {user.username}: {user.email}

            <button
                className={"border-2"}
                onClick={() => onUserClick(user.id)}
            >
                click me
            </button>
        </div>
    );
};
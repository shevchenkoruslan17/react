import { useEffect, useState } from "react";
import type { IUser } from "../../models/IUser.ts";
import type { IUserResponseModel } from "../../models/IUserResponseModel.ts";
import { UserComponent } from "../user-component/UserComponent.tsx";
import { userService } from "../../services/api.service.ts";
import { CartsComponent } from "../carts-component/CartsComponent.tsx";

export const UsersComponent = () => {

    const [users, setUsers] = useState<IUser[]>([]);
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

    useEffect(() => {
        userService.getAllUsers()
            .then(({ users }: IUserResponseModel) => {
                setUsers(users);
            });
    }, []);

    if (selectedUserId !== null) {
        return <CartsComponent userId={selectedUserId}/>;
    }

    return (
        <div>
            {
                users.map((user: IUser) => (
                    <UserComponent
                        key={user.id}
                        user={user}
                        onUserClick={setSelectedUserId}
                    />
                ))
            }
        </div>
    );
};
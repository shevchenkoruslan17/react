import type {FC} from "react";
import type {IUser} from "../../model/IUser.ts";

type UserPropType = {
    item:IUser;
}
const UserComponents:FC<UserPropType> = ({item}) => {
    return (
        <div key={item.id}>{item.name}</div>
    )
}
export default UserComponents

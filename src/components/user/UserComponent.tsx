import type {FC} from "react";
import type {IUser} from "../../model/IUser";
import {Link,useNavigate} from "react-router-dom";

type UserTypeProps = {
    item:IUser
}

const UserComponent:FC<UserTypeProps> = ({item}) => {
    const navigate = useNavigate();
    const handLeOnClick=()=>{
        navigate('details',{state:item})
    }
    return(
        <div>
            <link to={'details'}>{item.username}</link>
            <button onClick={handLeOnClick}>go to details</button>

        </div>
    )
}
export default UserComponent;
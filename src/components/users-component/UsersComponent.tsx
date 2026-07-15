import {useEffect,useState} from "react";
import type {IUser} from "../../model/IUser.ts"
import UserComponents from "../user-component/UserComponents.tsx";


const UsersComponent = () => {
     const[users,setUser]=useState<IUser[]>([]);
     useEffect(()=> {
         fetch('http://jsonplaceholder.typicode.com/users')
             .then(value => value.json())
             .then(reponse => {
                 setUser(reponse)
             });
         return()=> {
             console.log('done')
         }

     },[]);
     return (
         <div>
             {
                 users.map(user=> <UserComponents key={user.id} item={user}/>)
             }
         </div>
     )
 };

export default UsersComponent;

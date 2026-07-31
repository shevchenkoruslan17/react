import type {IUser} from "../model/IUser.tsx";

export const userService = {
    getUsers: async ():Promise<IUser[]> => {
         return await fetch('https://jsonplaceholder.typicode.com/users')
            .then(value => value.json())
    }
}
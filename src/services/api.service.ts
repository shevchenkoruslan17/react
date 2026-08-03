import type {IUser} from "../model/IUser.ts";
import {urls} from "../constants/urls.ts";
import type {IPost} from "../model/IPost.ts";


export const userService = {
    getUsers: async ():Promise<IUser[]> => {
         return await fetch('https://jsonplaceholder.typicode.com/users')
            .then(value => value.json())
    },
    getUser: async (id: number)=>{
        return await fetch(urls.users.byId(id))
            .then(value=> value.json)
    }
}

export const postServices={
    getAllPostsOfUserById: async (id:number):Promise<IPost[]>=>{
        return await fetch(urls.posts.userPostsById(id))
            .then(value => value.json())
    }
}
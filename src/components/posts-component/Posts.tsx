import './Posts.css'
import {useEffect, useState} from "react";
import {Post} from "../post-component/Post.tsx";
import type {PostModel} from "../../models/PostModel.ts";
import {loadPosts} from "../../servise/api.servise.ts";

export const Posts = () => {
    const [posts, setPosts] = useState<PostModel[]>([])
    useEffect(() => {

        async function fetchPosts() {
            let allPosts = await loadPosts()
            setPosts(allPosts)
        }

        fetchPosts()
    },[]);

    return (
        <div>
            {
                posts.map(post=>(<Post post={post} key={post.id}/>))
            }
        </div>
    );
};
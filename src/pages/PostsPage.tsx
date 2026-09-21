import {useAppDispatch, useAppSelector} from "../redux/store.ts";
// Імпортуємо два власні хуки для роботи з Redux.
// useAppDispatch дозволяє отримати функцію dispatch,
// useAppSelector дозволяє отримати потрібні дані

import {useEffect} from "react";
// Імпортуємо хук useEffect з React.

import {postAction} from "../redux/slices/PostSlice.ts";
// Імпортуємо actions, пов'язані з posts,

export const PostsPage = () => {
// Створюємо React функціональний компонент PostsPage.

    const dispatch = useAppDispatch();
    // Викликаємо useAppDispatch() він повертає функцію dispatch.
    // dispatch потрібен для того щоб відправляти actions у Redux.

    const posts = useAppSelector(state => state.postStoreSlice.posts);
    // Викликаємо useAppSelector(), щоб отримати posts з Redux.

    useEffect(() => {
    // Викликаємо React-хук useEffect.
    // Перший аргумент — callback-функція,

        dispatch(postAction.loadPosts())
        // Викликаємо dispatch.

    },[]);
    // Другий аргумент useEffect — масив залежностей.

    return (
        <>
            {posts.map((post) => (
                <div key={post.id}>
                    {post.title}
                </div>
            ))}
        </>
    );


};
import {useAppDispatch, useAppSelector} from "../redux/store.ts";
// Імпортуємо два власні типізовані хуки для роботи з Redux.
// useAppDispatch дозволяє отримати функцію dispatch
// та відправляти actions у Redux.
// useAppSelector дозволяє отримувати дані з Redux state.

import {useEffect} from "react";
// Імпортуємо хук useEffect з React.
// useEffect використовується для виконання побічних ефектів
// після рендерингу компонента.

import {postAction} from "../redux/slices/PostSlice.ts";
// Імпортуємо actions, пов'язані з posts.
// postAction містить loadPosts для отримання постів з API.

export const PostsPage = () => {
    // Створюємо React-функціональний компонент PostsPage.
    // Компонент відповідає за отримання та відображення списку постів.

    const dispatch = useAppDispatch();
    // Викликаємо useAppDispatch().
    // Він повертає функцію dispatch.
    // dispatch потрібен для відправлення actions у Redux store.

    const posts = useAppSelector(
        state => state.postStoreSlice.posts
    );
    // Викликаємо useAppSelector(), щоб отримати posts з Redux state.
    // postStoreSlice — розділ Redux state, який відповідає за пости.
    // posts — масив постів, який зберігається в цьому розділі.

    useEffect(() => {
        // useEffect виконується після рендерингу компонента.
        // Використовуємо його для запуску завантаження постів.

        dispatch(postAction.loadPosts());
        // Викликаємо dispatch та передаємо йому loadPosts().
        // loadPosts запускає асинхронний thunk,
        // який отримує пости з API
        // та записує їх у Redux state після успішного запиту.

    }, []);
    // Другий аргумент useEffect — масив залежностей.
    // Порожній масив означає, що effect виконується
    // один раз після першого монтування компонента.

    return (
        <>
            {posts.map((post) => (
                // map() проходить по кожному посту
                // та створює JSX-елемент для кожного елемента масиву.

                <div key={post.id}>
                    // key={post.id} — унікальний ключ React
                    // для кожного елемента списку.
                    {post.title}
                    // Виводимо заголовок поточного поста.
                </div>
            ))}
        </>
    );
    // Після отримання даних з Redux
    // компонент відображає заголовок кожного поста.
};
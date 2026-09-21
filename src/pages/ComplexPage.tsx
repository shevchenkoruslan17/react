import {useAppDispatch, useAppSelector} from "../redux/store.ts";
// Імпортуємо два власні хуки для роботи з Redux.
// useAppDispatch отримує функцію dispatch,
// useAppSelector дозволяє отримати дані з Redux store.

import {useEffect} from "react";
// Імпортуємо React-хук useEffect.
// useEffect дозволяє виконувати певний код

import {userActions} from "../redux/slices/UserSlice.ts";
// Імпортуємо actions, пов'язані з users.
// userActions містить action loadUsers() який буде використовуватися для завантаження користувачів.

import {postAction} from "../redux/slices/PostSlice.ts";
// Імпортуємо actions, пов'язані з posts.
// postAction містить action loadPosts(),

import {commentActions} from "../redux/slices/CommentSlice.ts";
// Імпортуємо actions для роботи з comments.
// запускає завантаження коментарів.

export const ComplexPage = () => {
// Створюємо React компонент ComplexPage.

    const dispatch = useAppDispatch();
    // Отримуємо функцію dispatch через власний Redux хук.
    // dispatch використовується для відправлення actions у Redux.

    const {
        commnetStoreSlice: {comments},
        userStoreSlice: {users},
        postStoreSlice: {posts}
    } = useAppSelector(state => state);

    useEffect(() => {
    // Викликаємо useEffect.

        if (!users.length) {
            // Перевіряємо, чи є users порожнім масивом
            // length повертає кількість елементів масиву

            dispatch(userActions.loadUsers());
            // Якщо users порожній відправляємо action
        }

        if (!posts.length) {
            // Перевіряємо, чи немає постів

            dispatch(postAction.loadPosts());
            // Якщо масив posts порожній запускаємо завантаження постів
        }

        if (!comments.length) {
            // Перевіряємо, чи немає comments

            dispatch(commentActions.loadComments());
            // Якщо коментарів немає запускаємо їх завантаження
        }

    }, [])
    return (
        <>
        </>
    );
};

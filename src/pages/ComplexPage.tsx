import {useAppDispatch, useAppSelector} from "../redux/store.ts";
// Імпортуємо два власні типізовані Redux-хуки.
// useAppDispatch використовується для відправлення actions у Redux.
// useAppSelector використовується для отримання даних із Redux state.

import {useEffect} from "react";
// Імпортуємо React-хук useEffect.
// useEffect використовується для виконання побічних ефектів
// після рендерингу компонента.

import {userActions} from "../redux/slices/UserSlice.ts";
// Імпортуємо actions, пов'язані з users.
// userActions містить loadUsers(),
// який використовується для завантаження користувачів.

import {postAction} from "../redux/slices/PostSlice.ts";
// Імпортуємо actions, пов'язані з posts.
// postAction містить loadPosts(),
// який використовується для завантаження постів.

import {commentActions} from "../redux/slices/CommentSlice.ts";
// Імпортуємо actions для роботи з comments.
// commentActions містить loadComments(),
// який запускає завантаження коментарів.

export const ComplexPage = () => {
    // Створюємо React-функціональний компонент ComplexPage.
    // Ця сторінка працює одразу з трьома частинами Redux state:
    // users, posts та comments.

    const dispatch = useAppDispatch();
    // Отримуємо функцію dispatch через власний типізований Redux-хук.
    // dispatch використовується для відправлення actions у Redux store.

    const {commnetStoreSlice: {comments}, userStoreSlice: {users}, postStoreSlice: {posts}} = useAppSelector(state => state);
    // Отримуємо весь Redux state за допомогою useAppSelector().
    // Далі за допомогою деструктуризації одразу отримуємо:
    // comments — масив коментарів,
    // users — масив користувачів,
    // posts — масив постів.
    // commnetStoreSlice, userStoreSlice та postStoreSlice —
    // це назви розділів state, які були зареєстровані у store.

    useEffect(() => {
        // useEffect виконується після рендерингу компонента.
        // У ньому перевіряємо, чи є необхідні дані в Redux state.
        // Якщо певний масив порожній — запускаємо його завантаження.

        if (!users.length) {
            // Перевіряємо, чи є масив users порожнім.
            // length повертає кількість елементів масиву.
            // Якщо length дорівнює 0, !users.length буде true.

            dispatch(userActions.loadUsers());
            // Якщо користувачів немає,
            // відправляємо action loadUsers().
            // Він запускає асинхронне отримання користувачів з API.
        }

        if (!posts.length) {
            // Перевіряємо, чи є масив posts порожнім.
            // Якщо length дорівнює 0, дані ще не завантажені.

            dispatch(postAction.loadPosts());
            // Якщо постів немає,
            // запускаємо асинхронне завантаження постів з API.
        }

        if (!comments.length) {
            // Перевіряємо, чи є масив comments порожнім.
            // Якщо коментарів немає, потрібно отримати їх з API.

            dispatch(commentActions.loadComments());
            // Якщо коментарів немає,
            // запускаємо асинхронне завантаження коментарів.
        }
    }, []);
    // Порожній масив залежностей означає,
    // що effect запускається один раз після першого монтування компонента.

    return (
        <>
        </>
    );
    // Поки що компонент не має власного візуального вмісту.
    // Його основне завдання — перевірити Redux state
    // та за необхідності завантажити users, posts і comments.
};

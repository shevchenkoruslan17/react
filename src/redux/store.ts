import {configureStore} from "@reduxjs/toolkit";
// Імпортуємо configureStore з Redux Toolkit.
// configureStore використовується для створення та налаштування
// центрального Redux store.
// Він автоматично налаштовує необхідне Redux-оточення
// та спрощує роботу зі store.

import {userSlice} from "./slices/UserSlice.ts";
// Імпортуємо userSlice.
// userSlice містить state та логіку, пов'язану з користувачами.

import {postSlice} from "./slices/PostSlice.ts";
// Імпортуємо postSlice.
// Він містить state та логіку, пов'язану з posts.

import {commentSlice} from "./slices/CommentSlice.ts";
// Імпортуємо commentSlice.
// Він містить state та логіку, пов'язану з comments.

import {useDispatch, useSelector} from "react-redux";
// Імпортуємо стандартні Redux-хуки з react-redux.
// useDispatch дозволяє відправляти actions у Redux store.
// useSelector дозволяє отримувати дані зі стану Redux store.

export const store = configureStore({
    // Створюємо Redux store за допомогою configureStore().
    // store — центральне сховище стану всього застосунку.
    // export дозволяє використовувати store в інших файлах,
    // наприклад у main.tsx через Provider.

    reducer: {
        // reducer — об'єкт, у якому реєструємо reducers
        // усіх наших Redux slices.
        // Кожен ключ цього об'єкта стане окремим розділом
        // глобального Redux state.

        userStoreSlice: userSlice.reducer,
        // Реєструємо reducer UserSlice.
        // userStoreSlice — назва розділу state,
        // у якому буде зберігатися стан користувачів.

        postStoreSlice: postSlice.reducer,
        // Реєструємо reducer PostSlice.
        // postStoreSlice — назва розділу state,
        // у якому буде зберігатися стан постів.

        commnetStoreSlice: commentSlice.reducer,
        // Реєструємо reducer CommentSlice.
        // commnetStoreSlice — назва розділу state,
        // у якому буде зберігатися стан коментарів.
    }
});


export const useAppDispatch =
    useDispatch.withTypes<typeof store.dispatch>();
// Створюємо власний типізований хук useAppDispatch.
// useDispatch — стандартний Redux-хук, який повертає dispatch.
// withTypes<typeof store.dispatch>() додає TypeScript-тип
// нашого конкретного dispatch.
// Завдяки цьому TypeScript знає, які actions можна dispatch-ити.

export const useAppSelector =
    useSelector.withTypes<ReturnType<typeof store.getState>>();
// Створюємо власний типізований хук useAppSelector.
// useSelector дозволяє отримувати дані з Redux store.
// ReturnType<typeof store.getState> визначає повний тип
// стану нашого Redux store.
// Завдяки цьому при використанні useAppSelector
// TypeScript автоматично знає структуру state.
import {configureStore} from "@reduxjs/toolkit";
// Імпортуємо configureStore з Redux Toolkit configureStore використовується для створення та налаштування центрального Redux store.

import {userSlice} from "./slices/UserSlice.ts";
// Імпортуємо userSlice userSlice містить state та логіку пов'язану з користувачами.

import {postSlice} from "./slices/PostSlice.ts";
// Імпортуємо postSlice Він відповідає за state, пов'язаний з posts.

import {commentSlice} from "./slices/CommentSlice.ts";
// Імпортуємо commentSlice Він відповідає за state, пов'язаний з comments.

import {useDispatch, useSelector} from "react-redux";
// Імпортуємо стандартні Redux-хуки з react-redux.
// useDispatch дозволяє відправляти actions у Redux.
// useSelector дозволяє отримувати дані з Redux store.

export const store = configureStore({
// Створюємо Redux store за допомогою configureStore().
// store центральне сховище стану всього застосунку export означає, що store можна імпортувати в інших файлах.

    reducer: {
        // reducer об'єкт, у якому ми реєструємо reducers наших slice.
        // Кожен ключ цього об'єкта стане частиною Redux state.

        userStoreSlice: userSlice.reducer,
        // Реєструємо reducer UserSlice.
        // userStoreSlice назва цього розділу state.

        postStoreSlice: postSlice.reducer,
        // Реєструємо reducer PostSlice.
        // postStoreSlice  назва розділу state.

        commnetStoreSlice: commentSlice.reducer,
        // Реєструємо reducer CommentSlice.
        // commnetStoreSlice назва розділу state.
    }
});

export const useAppDispatch =
    useDispatch.withTypes<typeof store.dispatch>();
// Створюємо власний типізований хук useAppDispatch.
// useDispatch стандартний Redux-хук який повертає dispatch.

export const useAppSelector =
    useSelector.withTypes<ReturnType<typeof store.getState>>();
// Створюємо власний типізований хук useAppSelector.
// useSelector дозволяє отримувати дані з Redux store.

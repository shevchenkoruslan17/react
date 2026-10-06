import { useAppDispatch, useAppSelector } from "../redux/store.ts";
// Імпортуємо власні Redux-хуки з файлу store.ts.
// useAppDispatch дозволяє отримати функцію dispatch.
// useAppSelector дозволяє отримувати дані зі стану Redux Store.

import { useEffect } from "react";
// Імпортуємо стандартний React-хук useEffect.
// useEffect використовується для виконання коду після рендерингу компонента.

import { commentActions } from "../redux/slices/CommentSlice.ts";
// Імпортуємо actions з CommentSlice.
// Через commentActions можна викликати thunk для завантаження comments.

import { type IComment } from "../models/IComment.ts";
// Імпортуємо TypeScript-тип IComment.
// Він описує структуру одного comment.

export const CommentsPage = () => {
    // Створюємо React-компонент CommentsPage.
    // Компонент відповідає за відображення списку comments.

    const dispatch = useAppDispatch();
    // Викликаємо власний Redux-хук useAppDispatch().
    // Він повертає функцію dispatch.
    // dispatch використовується для відправлення actions у Redux.

    const commenst = useAppSelector(
        state => state.commnetStoreSlice.comments
    );
    // useAppSelector дозволяє отримати дані з Redux Store.
    // state — це весь Redux state.
    // commnetStoreSlice — slice, який відповідає за comments.
    // comments — масив comments, який зберігається у цьому slice.

    useEffect(() => {
        // Викликаємо React-хук useEffect.
        // Код всередині useEffect виконується після першого рендерингу компонента.

        dispatch(commentActions.loadComments());
        // Викликаємо dispatch і передаємо йому action loadComments().
        // loadComments() запускає асинхронне завантаження comments.
    }, []);
    // Порожній масив залежностей означає,
    // що useEffect виконається один раз після монтування компонента.

    return (
        <>
            {commenst.map((comment: IComment) => (
                <div key={comment.id}>
                    {/* key={comment.id} — унікальний ключ для кожного елемента списку. */}
                    {comment.name}
                    {/* Виводимо name поточного comment на сторінку. */}
                </div>
            ))}
            {/*
                commenst — масив comments.
                .map() проходить по кожному елементу масиву
                та створює для нього JSX-елемент.
            */}
        </>
    );
    // Повертаємо JSX, який відображає список comments.
};
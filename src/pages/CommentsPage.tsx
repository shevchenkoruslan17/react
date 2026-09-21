import {useAppDispatch, useAppSelector} from "../redux/store.ts";
// Імпортуємо два власні Redux хуки з файлу store.ts.
// useAppDispatch дозволяє отримати функцію dispatch.
// Через dispatch ми відправляємо actions у Redux.

import {useEffect} from "react";
// Імпортуємо стандартний React-хук useEffect.
// useEffect дозволяє виконати певний код компонента.

import {commentActions} from "../redux/slices/CommentSlice.ts";
// Імпортуємо commentActions з Redux slice.

import {type IComment} from "../models/IComment.ts";
// Імпортуємо TypeScript тип IComment.

export const CommentsPage = () => {
// Створюємо React-компонент CommentsPage.
// const створюємо константу.
// CommentsPage назва компонента.

    const dispatch = useAppDispatch();
    // Викликаємо власний Redux хук useAppDispatch().
    // Він повертає функцію dispatch dispatch використовується для відправлення action у Redux.

    const commenst = useAppSelector(state => state.commnetStoreSlice.comments);
    // useAppSelector дозволяє отримати дані з Redux store.
    // state це весь Redux state.

    useEffect(() => {
    // Викликаємо React хук useEffect.
    // useEffect приймає два основних аргументи:1. функцію, яку потрібно виконати; 2. масив залежностей.

        dispatch(commentActions.loadComments());
        // Викликаємо dispatch і передаємо йому action loadComments().
        // commentActions.loadComments()
    }, []);

    return (
        <>
            {commenst.map((comment: IComment) => (
                <div key={comment.id}>
                    {comment.name}
                </div>
            ))}
                {/*//commenst  масив comments.*/}
                {/*.map() проходить по кожному елементу масиву*/}
                {/*і створює для нього JSX-елемент.*/}
                {/*comment.id  отримуємо id поточного comment.*/}
                {/*comment.name  отримуємо name поточного comment і показуємо його на сторінці.*/}
        </>
    );
};
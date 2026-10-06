import {useEffect} from "react";
// Імпортуємо хук useEffect з React.
// useEffect дозволяє виконувати побічні ефекти
// після рендерингу компонента.

import {useAppDispatch, useAppSelector} from "../redux/store.ts";
// Імпортуємо два власні типізовані Redux-хуки.
// useAppDispatch використовується для відправлення actions у Redux.
// useAppSelector використовується для отримання даних зі Redux state.

import {userActions} from "../redux/slices/UserSlice.ts";
// Імпортуємо actions, пов'язані з користувачами.
// Серед них є асинхронний action loadUsers,
// який отримує користувачів з API.

import {type IUser} from "../models/IUser.ts";
// Імпортуємо TypeScript-тип IUser.
// Він описує структуру об'єкта користувача.

export const UsersPage = () => {
    // Створюємо React-функціональний компонент UsersPage.
    // Цей компонент відповідає за відображення списку користувачів.

    const dispatch = useAppDispatch();
    // Викликаємо useAppDispatch().
    // Отримуємо функцію dispatch, за допомогою якої
    // можемо відправляти actions у Redux store.

    const users = useAppSelector(
        (state) => state.userStoreSlice.users
    );
    // Викликаємо useAppSelector(), щоб отримати users з Redux state.
    // userStoreSlice — розділ Redux state, який відповідає за користувачів.
    // users — масив користувачів, отриманий із цього state.

    useEffect(() => {
        // useEffect виконується після рендерингу компонента.
        // У ньому запускаємо отримання користувачів з API.

        dispatch(userActions.loadUsers());
        // Викликаємо dispatch() та передаємо йому loadUsers().
        // loadUsers запускає асинхронний thunk,
        // який отримує користувачів з API
        // та після успішного запиту записує їх у Redux state.

    }, []);
    // Порожній масив залежностей означає,
    // що цей effect виконується один раз після першого монтування компонента.

    return (
        <>
            {users.map((user: IUser) => (
                // map() проходить по кожному елементу масиву users
                // та створює JSX-елемент для кожного користувача.

                <div key={user.id}>
                    // key={user.id} — унікальний ключ React
                    // для кожного елемента списку.
                    {user.name}
                    // Виводимо ім'я поточного користувача.
                </div>
            ))}
        </>
    );
    // Таким чином компонент отримує дані з Redux
    // та відображає ім'я кожного користувача на сторінці.
};
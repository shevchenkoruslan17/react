import {useEffect} from "react";
// Імпортуємо хук useEffect з React.

import {useAppDispatch, useAppSelector} from "../redux/store.ts";
// Імпортуємо два власні типізовані Redux-хуки.

import {userActions} from "../redux/slices/UserSlice.ts";
// Імпортуємо actions, пов'язані з користувачами.

import {type IUser} from "../models/IUser.ts";
// Імпортуємо TypeScript-тип IUser.

export const UsersPage = () => {
// Створюємо React-функціональний компонент UsersPage

    const dispatch = useAppDispatch();
    // Викликаємо useAppDispatch().

    const users = useAppSelector((state) => state.userStoreSlice.users);
    // Викликаємо useAppSelector(), щоб отримати users з Redux.

    useEffect(() => {
    // Викликаємо useEffect.

        dispatch(userActions.loadUsers());
        // Викликаємо dispatch().

    }, []);

    return (
        <>
            {users.map((user: IUser) => (
                <div key={user.id}>
                    {user.name}
                </div>
            ))}
        </>
    );


    // users.map() проходить по кожному користувачу
    // user — поточний елемент масиву.
    // key={user.id} — унікальний ключ React для кожного елемента списку.
    // {user.name} — виводимо ім'я поточного користувача.
};
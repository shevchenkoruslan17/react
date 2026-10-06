import {type IUser} from "../../models/IUser.ts";
// Імпортуємо TypeScript-тип IUser.
// Він описує структуру об'єкта користувача.

import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
// Імпортуємо інструменти Redux Toolkit.
// createSlice — створює Redux slice зі state та reducers.
// createAsyncThunk — використовується для створення асинхронних actions.
// PayloadAction — типізує дані, які передаються в action.

import {getAll} from "../../services/api.service.ts";
// Імпортуємо універсальну функцію getAll() з API-сервісу.
// Вона використовується для виконання HTTP-запиту до API.

type UserSliceType = {
    users: IUser[]
}
// Створюємо TypeScript-тип UserSliceType.
// Він описує структуру state нашого UserSlice.
// users — масив користувачів типу IUser.

const initUserSliceState: UserSliceType = {
    users: []
};
// Створюємо початковий state.
// Спочатку масив користувачів порожній.
// Після успішного запиту він буде заповнений даними з API.

const loadUsers = createAsyncThunk(
    "loadUsers",
    async (_, thunkAPI) => {
        // Створюємо асинхронний thunk loadUsers.
        // createAsyncThunk дозволяє виконувати асинхронну операцію,
        // наприклад отримання даних з API.
        //
        // "_" — перший параметр thunk-функції.
        // Він не використовується, тому позначений символом "_".
        //
        // thunkAPI — об'єкт Redux Toolkit,
        // який надає додаткові можливості для роботи з thunk.

        const users = await getAll<IUser[]>('/users');
        // Викликаємо API-сервіс getAll().
        // Передаємо endpoint "/users", щоб отримати список користувачів.
        // <IUser[]> повідомляє TypeScript,
        // що API повинен повернути масив користувачів.
        // await очікує завершення асинхронного HTTP-запиту.

        console.log(users);
        // Виводимо отриманих користувачів у консоль.
        // Це використовується для перевірки результату запиту.

        return thunkAPI.fulfillWithValue(users);
        // Повертаємо успішний результат thunk.
        // fulfillWithValue() створює fulfilled-результат
        // та передає отримані users у payload action.
    }
);

// Створюємо Redux slice для роботи зі станом користувачів.
export const userSlice = createSlice({
    // createSlice автоматично створює reducer
    // та actions для цього slice.

    name: 'userSlice',
    // name — унікальна назва Redux slice.
    // Вона використовується Redux Toolkit
    // для формування назв actions.

    initialState: initUserSliceState,
    // initialState — початковий стан UserSlice.
    // На початку users містить порожній масив.

    reducers: {},
    // reducers містить звичайні синхронні reducers.
    // У цьому slice власних синхронних reducers немає,
    // тому об'єкт залишається порожнім.

    extraReducers: builder =>
        builder.addCase(
            loadUsers.fulfilled,
            (state, action: PayloadAction<IUser[]>) => {
                // extraReducers дозволяє slice реагувати
                // на actions, створені поза його reducers.
                //
                // loadUsers.fulfilled спрацьовує,
                // коли асинхронний запит loadUsers завершився успішно.
                //
                // action.payload містить масив користувачів,
                // який був повернутий з thunk.

                state.users = action.payload;
                // Записуємо отриманий масив користувачів
                // у users нашого Redux state.
            }
        )
});
export const userActions = {...userSlice.actions, loadUsers};
// Створюємо та експортуємо об'єкт userActions.
// {...userSlice.actions} додає всі звичайні actions,
// автоматично створені createSlice.
// loadUsers додаємо окремо, тому що він створений
// за допомогою createAsyncThunk.
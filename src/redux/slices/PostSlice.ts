import {type IPost} from "../../models/iPost.ts";
// Імпортуємо TypeScript-тип IPost.
// Він описує структуру об'єкта поста.

import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
// Імпортуємо інструменти Redux Toolkit.
// createSlice — створює Redux slice зі state та reducers.
// createAsyncThunk — використовується для асинхронних операцій.
// PayloadAction — типізує дані, які передаються в action.

import {getAll} from "../../services/api.service.ts";
// Імпортуємо універсальну функцію getAll() з API-сервісу.
// Вона використовується для отримання даних з API.

type PostSliceType = {
    posts: IPost[]
}
// Створюємо TypeScript-тип PostSliceType.
// Він описує структуру state цього slice.
// posts — масив постів типу IPost.

const initPostSliceState: PostSliceType = {
    posts: []
};
// Створюємо початковий state PostSlice.
// Спочатку масив posts порожній.
// Після успішного запиту він буде заповнений даними з API.

const loadPosts = createAsyncThunk(
    'loadPosts',
    async (_, thunkAPI) => {
        // Створюємо асинхронний thunk loadPosts.
        // createAsyncThunk використовується для виконання
        // асинхронного запиту до API.
        //
        // "_" — параметр thunk, який ми не використовуємо.
        // thunkAPI — об'єкт Redux Toolkit з додатковими
        // можливостями для роботи з thunk.

        const posts = await getAll<IPost[]>('/posts');
        // Викликаємо getAll() для отримання постів.
        // "/posts" — endpoint API для отримання списку постів.
        // <IPost[]> повідомляє TypeScript,
        // що очікуємо масив об'єктів IPost.
        // await очікує завершення асинхронного запиту.

        console.log(posts);
        // Виводимо отримані пости в консоль.
        // Це допомагає перевірити результат запиту.

        return thunkAPI.fulfillWithValue(posts);
        // Повертаємо успішний результат thunk.
        // fulfillWithValue() передає отримані posts
        // у payload fulfilled action.
    }
);

// Створюємо Redux slice для роботи зі станом постів.
export const postSlice = createSlice({
    // createSlice автоматично створює reducer
    // та actions для цього slice.

    name: 'postSlice',
    // name — назва цього Redux slice.
    // Вона використовується для формування назв actions.

    initialState: initPostSliceState,
    // initialState — початковий state цього slice.
    // Спочатку posts містить порожній масив.

    reducers: {},
    // reducers містить звичайні синхронні reducers.
    // У цьому slice власних синхронних reducers немає,
    // тому об'єкт залишається порожнім.

    extraReducers: builder => builder
        // extraReducers дозволяє slice реагувати
        // на actions, які створені поза його reducers.
        // У нашому випадку він реагує на результат loadPosts.

        .addCase(
            loadPosts.fulfilled,
            (state, action: PayloadAction<IPost[]>) => {
                // loadPosts.fulfilled спрацьовує,
                // коли асинхронний запит завершився успішно.
                //
                // PayloadAction<IPost[]> означає,
                // що payload action містить масив постів типу IPost[].

                state.posts = action.payload;
                // action.payload містить отримані з API пости.
                // Записуємо їх у posts нашого Redux state.
            }
        ),
});
export const postAction = {...postSlice.actions, loadPosts};
// Створюємо та експортуємо об'єкт postAction.
// {...postSlice.actions} додає звичайні actions,
// автоматично створені createSlice.
// loadPosts додаємо окремо,
// оскільки він створений через createAsyncThunk.
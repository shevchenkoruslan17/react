import {type IComment} from "../../models/IComment.ts";
// Імпортуємо TypeScript-тип IComment.
// Він описує структуру об'єкта коментаря.

import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
// Імпортуємо інструменти Redux Toolkit.
// createAsyncThunk — використовується для створення асинхронного action.
// createSlice — створює Redux slice зі state та reducers.
// PayloadAction — TypeScript-тип для типізації даних action.

import {getAll} from "../../services/api.service.ts";
// Імпортуємо універсальну функцію getAll() з API-сервісу.
// getAll() відповідає за виконання GET-запиту до API.

type CommentSliceType = {
    comments: IComment[]
}
// Створюємо TypeScript-тип для state нашого slice.
// CommentSliceType описує структуру state.
// comments — масив коментарів типу IComment.

const initCommentSliceState: CommentSliceType = {
    comments: []
};
// Створюємо початковий state для CommentSlice.
// На початку масив comments порожній.
// Після успішного запиту він буде заповнений даними з API.

const loadComments = createAsyncThunk(
    'loadPosts',
    async (_, thunkAPI) => {
        // Створюємо асинхронний thunk loadComments.
        // createAsyncThunk використовується для виконання
        // асинхронного запиту до API.
        //
        // "_" — параметр thunk, який у цьому випадку не використовується.
        // thunkAPI — об'єкт Redux Toolkit, який надає додаткові
        // можливості для роботи з асинхронним action.

        const comments = await getAll<IComment[]>('/comments');
        // Викликаємо getAll() для отримання коментарів.
        // "/comments" — endpoint API для отримання коментарів.
        // <IComment[]> повідомляє TypeScript,
        // що очікуємо масив об'єктів типу IComment.
        // await очікує завершення асинхронного HTTP-запиту.

        console.log(comments);
        // Виводимо отримані коментарі в консоль.
        // Це дозволяє перевірити результат запиту.

        return thunkAPI.fulfillWithValue(comments);
        // Повертаємо успішний результат thunk.
        // fulfillWithValue() передає отримані comments
        // у payload fulfilled action.
    }
);

// Створюємо Redux slice для роботи зі станом коментарів.
export const commentSlice = createSlice({
    // createSlice автоматично створює reducer
    // та actions для цього slice.

    name: 'commentSlice',
    // name — назва Redux slice.
    // Вона використовується для формування назв actions.

    initialState: initCommentSliceState,
    // initialState — початковий стан slice.
    // На початку comments містить порожній масив.

    reducers: {},
    // reducers містить звичайні синхронні reducers.
    // У цьому slice власних синхронних reducers немає,
    // тому об'єкт залишається порожнім.

    extraReducers: builder => builder.addCase(
        loadComments.fulfilled,
        (state, action: PayloadAction<IComment[]>) => {
            // extraReducers дозволяє slice реагувати
            // на actions, створені поза його reducers.
            //
            // loadComments.fulfilled спрацьовує,
            // коли асинхронний запит завершився успішно.
            //
            // state — поточний state CommentSlice.
            // action — action, який прийшов від thunk.
            // PayloadAction<IComment[]> означає,
            // що action.payload містить масив коментарів.

            state.comments = action.payload;
            // action.payload містить дані, які повернув thunk.
            // Записуємо отримані comments у Redux state.
        }
    ),
});
export const commentActions = {...commentSlice.actions, loadComments};
// Створюємо та експортуємо об'єкт commentActions.
// {...commentSlice.actions} додає звичайні actions,
// автоматично створені createSlice.
// loadComments додаємо окремо,
// оскільки він створений через createAsyncThunk.
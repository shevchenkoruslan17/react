import {type IComment} from "../../models/IComment.ts";
// Імпортуємо TypeScript-тип IComment.

import {createAsyncThunk, createSlice, type PayloadAction,} from "@reduxjs/toolkit";
// Імпортуємо інструменти Redux Toolkit.
// createAsyncThunk — використовується для створення асинхронного action.
// createSlice — створює Redux slice.
// PayloadAction — TypeScript-тип для action

import {getAll} from "../../services/api.service.ts";
// Імпортуємо функцію getAll() із сервісу API.
// getAll() відповідає за виконання GET-запиту.

type CommentSliceType = {
    comments: IComment[]
}
// Створюємо TypeScript type для state нашого slice.
// CommentSliceType — описує структуру state.

const initCommentSliceState: CommentSliceType = {comments: []};
// Створюємо початковий state для CommentSlice.
// initCommentSliceState — назва змінної.

const loadComments = createAsyncThunk('loadPosts', async (_, thunkAPI) => {
        const comments = await getAll<IComment[]>('/comments');
        console.log(comments);
        return thunkAPI.fulfillWithValue(comments);
    }
);
export const commentSlice = createSlice({
    // Створюємо Redux slice за допомогою createSlice().
    name: 'commentSlice',
    // name — назва slice.
    initialState: initCommentSliceState,
    // initialState — початковий стан slice.
    reducers: {},
    // reducers — звичайні синхронні reducers.

    extraReducers: builder => builder.addCase(loadComments.fulfilled,
        (state, action: PayloadAction<IComment[]>) => {
            state.comments = action.payload
        }),
})
        // extraReducers дозволяє реагувати на actions,
        // state — поточний state CommentSlice.
        // action — action, який прийшов від thunk.
        // Записуємо отримані comments у Redux state.
        // action.payload — це дані які повернув наш thunk.

export const commentActions = {
    ...commentSlice.actions, loadComments
}
// Створюємо експортуємо об'єкт commentActions.
// Він об'єднує два джерела actions.


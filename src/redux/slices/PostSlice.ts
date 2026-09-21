import {type IPost} from "../../models/iPost.ts";
// Імпортуємо TypeScript-тип IPost.
import {createAsyncThunk, createSlice, type PayloadAction,} from "@reduxjs/toolkit";
// Імпортуємо інструменти Redux Toolkit.

import {getAll} from "../../services/api.service.ts";
// Імпортуємо функцію getAll() з API-сервісу.

type PostSliceType = {
    posts: IPost[]
}
// Створюємо TypeScript-тип PostSliceType.
// Він описує структуру state цього slice.

const initPostSliceState: PostSliceType = {posts: []};
// initPostSliceState — змінна яка містить початковий стан PostSlice.

const loadPosts = createAsyncThunk('loadPosts', async (_, thunkAPI) => {
        const posts = await getAll<IPost[]>('/posts');
        console.log(posts);
        return thunkAPI.fulfillWithValue(posts);
    }
);
// Створюємо асинхронний thunk loadPosts.

export const postSlice = createSlice({
    // Створюємо Redux slice за допомогою createSlice().
    name: 'postSlice',
    // name — назва цього slice.
    initialState: initPostSliceState,
    // initialState — початковий state slice.
    reducers: {},
    // reducers — звичайні синхронні reducers.
    extraReducers: builder => builder
        // extraReducers дозволяє slice реагувати на actions, які створені поза його reducers.
        .addCase(loadPosts.fulfilled, (state, action: PayloadAction<IPost[]>) => {
                state.posts = action.payload;
            }
        ),
});

export const postAction = {
    ...postSlice.actions,loadPosts
}
// Створюємо та експортуємо об'єкт postAction.

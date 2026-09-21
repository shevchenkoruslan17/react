import {type IUser} from "../../models/IUser.ts";
// Імпортуємо TypeScript-тип IUser.
import {createAsyncThunk, createSlice, type PayloadAction,} from "@reduxjs/toolkit";
// Імпортуємо інструменти Redux Toolkit.
import {getAll} from "../../services/api.service.ts";
// Імпортуємо функцію getAll() з API-сервісу.
type UserSliceType = {
    users: IUser[]
}
// Створюємо TypeScript-тип UserSliceType.
// Цей тип описує структуру state нашого UserSlice.

const initUserSliceState: UserSliceType = {users: []};
// Створюємо початковий state.

const loadUsers = createAsyncThunk("loadUsers", async (_, thunkAPI) => {
        const users = await getAll<IUser[]>('/users');
        console.log(users);
        return thunkAPI.fulfillWithValue(users);
    }
);
// Створюємо асинхронний thunk loadUsers.

export const userSlice = createSlice({
    // Створюємо Redux slice за допомогою createSlice().
    name: 'userSlice',
    // name — назва slice.
    initialState: initUserSliceState,
    // initialState — початковий state цього slice
    reducers: {},
    // reducers — звичайні синхронні reducers
    extraReducers: builder => builder.addCase(loadUsers.fulfilled,(state,action: PayloadAction<IUser[]>) => {
                state.users = action.payload;
            }
        ),
    // extraReducers дозволяє реагувати
    // на actions, створені поза reducers цього slice.
});
export const userActions = {...userSlice.actions, loadUsers};
// Створюємо та експортуємо об'єкт userActions.

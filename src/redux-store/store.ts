import { configureStore } from "@reduxjs/toolkit";
import syncTodoReducer from '../reducers/SyncTodoSlice'
import { todosApi, usersApi } from "../apis/todoList"

export const store = configureStore({
    reducer: {
        syncTodo: syncTodoReducer,
        [usersApi.reducerPath]: usersApi.reducer,
        [todosApi.reducerPath]: todosApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            usersApi.middleware,
            todosApi.middleware
        )
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
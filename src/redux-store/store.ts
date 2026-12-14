import { configureStore } from "@reduxjs/toolkit";
import syncTodoReducer from '../reducers/SyncTodoSlice'
export const store=configureStore({
    reducer:{
        syncTodo:syncTodoReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
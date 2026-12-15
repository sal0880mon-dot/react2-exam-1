import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const api = 'https://6ace4295f338359cf1c358b1.mockapi.io/1234'

export const getData = createAsyncThunk('asyncTodo/getData', async () => {
    try {
        const { data } = await axios.get(api)
        return data
    } catch (error) {
        console.error(error);
    }
})

export const deleteData=createAsyncThunk('asyncTodo/deleteData',async (id) => {
    try {
        await axios.delete(`${api}/${id}`)
    } catch (error) {
        console.error(error);
    }
})

const todoSlice = createSlice({
    name: 'asyncTodo',
    initialState: {
        data: []
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getData.fulfilled, (state, action) => {
                state.data = action.payload
            })
    }
})


export default todoSlice.reducer
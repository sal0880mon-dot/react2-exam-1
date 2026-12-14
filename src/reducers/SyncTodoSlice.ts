import { createSlice } from "@reduxjs/toolkit"

const initialState={
    data:[
        { id: 1, name: "Salmon" }
    ]
}

const syncTodoSlice=createSlice({
    name:'sync-todo',
    initialState,
    reducers:{
        deleteData:(state,{payload})=>{
            state.data=state.data.filter(el=>el.id!==payload)
        },
        addData:(state,{payload})=>{
            state.data.push(payload)
        },
        editData:(state,{payload})=>{
            state.data=state.data.map(el=>el.id==payload.id?payload:el)
        }
    }
})

export const {addData,editData,deleteData}=syncTodoSlice.actions

export default syncTodoSlice.reducer
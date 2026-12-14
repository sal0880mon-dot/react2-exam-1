import { create } from "zustand"

const data=[
    {id:1,name:'Salmon'}
]

export const useSyncTodoStore=create((set)=>({
    data,
    deleteData:(id)=>set((state)=>({
        data:state.data.filter(el=>el.id!==id)
    })),
    addData:(newData)=>set(state=>({
        data:[...state.data,newData]
    })),
    editData:(id,updateData)=>set(state=>({
        data:state.data.map(el=>el.id===id?updateData:el)
    }))
    
}))
import { useDispatch, useSelector } from "react-redux"
import {  type RootState } from "../redux-store/store"
import {  type AppDispatch } from "../redux-store/store"
import  { addData, deleteData, editData } from "../reducers/SyncTodoSlice"
import { useState } from "react"

const ReduxSyncTodo = () => {
    const data=useSelector((state:RootState)=>state.syncTodo.data)
    const dispatch=useDispatch<AppDispatch>()

    const [name,setName]=useState('')
    const [editId,setEditId]=useState(null)

    const handleSubmit=(event)=>{
        event.preventDefault()

        if (editId!==null) {
            dispatch(editData({
                id:editId,
                name:name
            }))
            setEditId(null)
        } else {
            dispatch(addData({
                id:Date.now(),
                name:name
            }))
        }
        setName('')
    }
  return (
    <div>
        <h1>Sync Todo List With Redux-Toolkit</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="name"/>
            <button type="submit">{editId!==null?'update':'save'}</button>
        </form>
        {
            data.map(el=>{
                return <div>
                    <h2>{el.name}</h2>
                    <button onClick={()=>dispatch(deleteData(el.id))}>delete</button>
                    <button onClick={()=>{setEditId(el.id),setName(el.name)}}>edit</button>
                </div>
            })
        }
    </div>
  )
}

export default ReduxSyncTodo
import {  useAtomValue, useSetAtom } from "jotai"
import { addDataAtom, deleteDataAtom, editDataAtom, getDataAtom } from "../atoms/AsyncTodoAtom"
import { useState } from "react"

const JotaiAsyncTodo = () => {
    const data=useAtomValue(getDataAtom)
    const deleteData=useSetAtom(deleteDataAtom)
    const addData=useSetAtom(addDataAtom)
    const editData=useSetAtom(editDataAtom)

    const [name,setName]=useState('')
    const [editId,setEditId]=useState(null)

    const handleDelete=(id)=>{
        deleteData(id)
    }

    const handleSubmit=(event)=>{
        event.preventDefault()

        if (editId!==null) {
            editData(editId,{
                id:editId,
                name:name
            })
            setEditId(null)
        } else {
            addData({
                id:Date.now(),
                name:name
            })
        }
        setName('')
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="name" value={name} onChange={e=>setName(e.target.value)}/>
            <button type="submit">submit</button>
        </form>
        <h1>Async Todo List With Jotai</h1>
        {
            data.map(el=>{
                return <div>
                    <h2>{el.name}</h2>
                    <button onClick={()=>handleDelete(el.id)}>delete</button>
                    <button onClick={()=>{setEditId(el.id),setName(el.name)}}>edit</button>
                </div>
            })
        }
    </div>
  )
}

export default JotaiAsyncTodo
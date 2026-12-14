import { useState } from "react"
import { useSyncTodoStore } from "../zustand-store/store"

const ZustandSyncTodo = () => {
    const data=useSyncTodoStore(state=>state.data)
    const deleteData=useSyncTodoStore(state=>state.deleteData)
    const addData=useSyncTodoStore(state=>state.addData)
    const editData=useSyncTodoStore(state=>state.editData)

    const [name,setName]=useState('')
    const [editId,setEditId]=useState(null)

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
        <h1>Sync Todo List With Zustand</h1>
        
        <form onSubmit={handleSubmit}>
            <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder={editId!==null?'edit name':'add name'}/>
            <button type="submit">{editId!==null?'update':'save'}</button>
        </form>
        {
            data.map(el=>{
                return <div>
                    <h2>{el.name}</h2>
                    <button onClick={()=>deleteData(el.id)}>delete</button>
                    <button onClick={()=>{setEditId(el.id),setName(el.name)}}>edit</button>
                </div>
            })
        }
    </div>
  )
}

export default ZustandSyncTodo
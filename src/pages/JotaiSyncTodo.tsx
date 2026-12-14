import { useAtomValue, useSetAtom } from "jotai"
import { addDataAtom, dataAtom, deleteDataAtom, editDataAtom } from "../atoms/syncTodoAtom"
import { useState } from "react"

const JotaiSyncTodo = () => {
    const data=useAtomValue(dataAtom)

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
        <h1>Sync Todo List With Jotai</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="name" value={name} onChange={e=>setName(e.target.value)}/>
            <button type="submit">{editId!==null?'update':'save'}</button>
        </form>
        {
            data.map(el=>{
                return <div>
                    <h2>{el.name}</h2>
                    <button onClick={()=>handleDelete(el.id)}>delete</button>
                    <button onClick={()=>{setName(el.name),setEditId(el.id)}}>edit</button>
                </div>
            })
        }
    </div>
  )
}

export default JotaiSyncTodo
import { useEffect, useState } from "react"
import { useAsyncTodoStore } from "../zustand-store/asyncStore"

const ZustandAsyncTodo = () => {
    const data=useAsyncTodoStore((state)=>state.data)
    const getData=useAsyncTodoStore((state)=>state.getData)
    const deleteData=useAsyncTodoStore((state)=>state.deleteData)

    const addData=useAsyncTodoStore((state)=>state.addData)
    const editData=useAsyncTodoStore((state)=>state.editData)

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
    useEffect(()=>{
        getData()
    },[])
  return (
    <div>
        <h1>Async Todo List With Zustand</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" value={name} onChange={e=>setName(e.target.value)}/>
            <button type="submit">submit</button>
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

export default ZustandAsyncTodo
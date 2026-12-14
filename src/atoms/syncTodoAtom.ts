import { atom } from "jotai"

const data=[
    {id:1,name:'Salmon'}
]

export const dataAtom=atom(data)

export const deleteDataAtom=atom(null,(get,set,id)=>{
    set(dataAtom,get(dataAtom).filter(el=>el.id!==id))
})

export const addDataAtom=atom(null,(get,set,newData)=>{
    set(dataAtom,[...get(dataAtom),newData])
})

export const editDataAtom=atom(null,(get,set,id,updateData)=>{
    set(dataAtom,get(dataAtom).map(el=>el.id===id?updateData:el))
})
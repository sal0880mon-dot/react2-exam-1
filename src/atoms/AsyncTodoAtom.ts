import axios from "axios";
import { atom } from "jotai";
import { atomWithRefresh } from "jotai/utils"

const api='https://6ace4295f338359cf1c358b1.mockapi.io/1234'

export const getDataAtom=atomWithRefresh(async () => {
    try {
        const {data}=await axios.get(api)
        return data
    } catch (error) {
        console.error(error);
    }
})

export const deleteDataAtom=atom(null,async (get,set,id) => {
    try {
        await axios.delete(`${api}/${id}`)
        set(getDataAtom)
    } catch (error) {
        console.error(error);
    }
})

export const addDataAtom=atom(null,async (get,set,newData) => {
    try {
        await axios.post(api,newData)
        set(getDataAtom)
    } catch (error) {
        console.error(error);
    }
})

export const editDataAtom=atom(null,async (get,set,id,updateData) => {
    try {
        await axios.put(`${api}/${id}`,updateData)
        set(getDataAtom)
    } catch (error) {
        console.error(error);
    }
})
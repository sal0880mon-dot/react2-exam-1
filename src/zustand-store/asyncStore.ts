import axios from "axios"
import { create } from "zustand"

const api = 'https://6ace4295f338359cf1c358b1.mockapi.io/1234'

export const useAsyncTodoStore = create((set,get) => ({
    data: [],
    getData: async () => {
        try {
            const { data } = await axios.get(api)
            set({data})
        } catch (error) {
            console.error(error);
        }
    },
    deleteData:async (id) => {
        try {
            await axios.delete(`${api}/${id}`)
            await get().getData()
        } catch (error) {
            console.error(error);
        }
    },
    addData:async (newData) => {
        try {
            await axios.post(api,newData)
            await get().getData()
        } catch (error) {
            console.error(error);
        }
    },
    editData:async (id,updateData) => {
        try {
            await axios.put(`${api}/${id}`,updateData)
            await get().getData()
        } catch (error) {
            console.error(error);
        }
    }

}))
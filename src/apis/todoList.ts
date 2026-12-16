
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const usersApi = createApi({
    reducerPath: 'users',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://to-dos-api.softclub.tj/api/users' }),
    endpoints: (build) => ({
        getUsers: build.query({
            query: () => ''
        }),
        deleteUsers: build.mutation({
            query: (id) => ({
                url: `/${id}`,
                method: 'DELETE'
            })
        }),
        addUsers: build.mutation({
            query: (newUser) => ({
                url: '',
                method: 'POST',
                body: newUser
            })
        }),
        editUsers: build.mutation({
            query: ({ id, updateUser }) => ({
                url: `/${id}`,
                method: 'PUT',
                body: updateUser
            })
        }),
    })
})

export const todosApi = createApi({
    reducerPath: 'todos',
    tagTypes: ['Todo'],
    baseQuery: fetchBaseQuery({ baseUrl: 'https://to-dos-api.softclub.tj/api/todos' }),
    endpoints: (build) => ({
        deleteData: build.mutation({
            query: (id) => ({
                url: `/${id}`,
                method: 'DELETE'
            }),
            invalidatesTags: ['Todo']
        }),
        addData: build.mutation({
            query: (newData) => ({
                url: '',
                method: 'POST',
                body: newData
            }),
            invalidatesTags: ['Todo']
        }),
        editData: build.mutation({
            query: ({ id, updateData }) => ({
                url: `/${id}`,
                method: 'PUT',
                body: updateData
            }),
            invalidatesTags: ['Todo']
        }),
        getTodoFull: build.infiniteQuery({
            providesTags: ['Todo'],
            query: ({ pageParam, queryArg}) => ({
                url: '',
                params: {
                    page: pageParam,
                    pageSize: 10,
                    search:queryArg.search
                }
            }),
            infiniteQueryOptions: {
                initialPageParam: 1,
                getNextPageParam: (lastPage) => {
                    if (lastPage.page < lastPage.totalPages) {
                        return lastPage.page + 1
                    }
                    return undefined
                }   
            }
        })
    })
})

export const { useGetUsersQuery, useDeleteUsersMutation, useAddUsersMutation, useEditUsersMutation } = usersApi

export const { useGetDataQuery, useGetTodoFullInfiniteQuery, useDeleteDataMutation, useAddDataMutation, useEditDataMutation } = todosApi

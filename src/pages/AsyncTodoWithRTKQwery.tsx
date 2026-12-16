
import { useEffect, useRef, useState } from "react"
import { useAddDataMutation, useDeleteDataMutation, useEditDataMutation, useGetTodoFullInfiniteQuery, useGetUsersQuery } from "../apis/todoList"

const AsyncTodoWithRTKQwery = () => {
    const [search, setSearch] = useState('')
    const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetTodoFullInfiniteQuery({search})
    const [deleteData] = useDeleteDataMutation()
    const { data: users } = useGetUsersQuery()
    const [editData] = useEditDataMutation()
    const [addData] = useAddDataMutation()

    const [editId, setEditId] = useState(null)
    const [userId, setUserId] = useState('')
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')


    const bottomRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
                fetchNextPage()
            }
        })

        if (bottomRef.current) {
            observer.observe(bottomRef.current)
        }

        return () => observer.disconnect()
    }, [hasNextPage, isFetchingNextPage, fetchNextPage])

    if (isLoading) return <h1>Loading...</h1>
    if (error) return <h1>Error</h1>

    const handleSubmit = (event) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        if (!name || !description || !userId) return

        if (editId !== null) {
            editData({
                id: editId,
                updateData: {
                    name,
                    description,
                    userId: Number(userId)
                }
            })
        } else {
            if (!formData.get('images')) return
            addData(formData)
        }

        event.currentTarget.reset()
        setName('')
        setDescription('')
        setUserId('')
        setEditId(null)
    }

    return (
        <div>
            <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />
            <form onSubmit={handleSubmit}>
                <input type="file" name="images" />
                <input
                    type="text"
                    placeholder="name"
                    name="name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="description"
                    name="description"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />
                <select name="userId" value={userId} onChange={e => setUserId(e.target.value)}>
                    <option value="">Choose user</option>
                    {
                        users?.data?.map(el => {
                            return <option value={el.id} key={el.id}>{el.name}</option>
                        })
                    }
                </select>
                <button type="submit">{editId !== null ? 'Update' : 'Save'}</button>
            </form>

            {
                data?.pages.map(page =>
                    page.data.map(el => (
                        <div key={el.id}>
                            <h2>{el.name}</h2>
                            <p>{el.description}</p>

                            <button onClick={() => deleteData(el.id)}>delete</button>

                            <button onClick={() => {
                                setEditId(el.id)
                                setName(el.name)
                                setDescription(el.description || '')
                                setUserId(String(el.userId || ''))
                            }}>
                                edit
                            </button>
                        </div>
                    ))
                )
            }

            <div ref={bottomRef}>
                {isFetchingNextPage && <h3>Loading...</h3>}
            </div>
        </div>
    )
}

export default AsyncTodoWithRTKQwery

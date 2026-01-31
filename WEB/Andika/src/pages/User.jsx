import { useEffect, useState } from "react"
import { baseUrl } from "../api/base"
import { useNavigate } from "react-router-dom"

export default function User() {
    const [users, setAdmin] = useState([])
    const [totalUser, setTotalUser] = useState([])
    const nav = useNavigate()
    const [user_id, setUserId] = useState('')

    useEffect(() => {
        fetchUser()
    }, [])

    const fetchUser = async () => {
        try {
            const res = await baseUrl.get('users')

            console.log(res.data)
            setTotalUser(res.data.totalElements)
            setAdmin(res.data.content)
        } catch (e) {
            console.log(e.response.data)
        }
    }

    const handleDelete = async (id) => {
        try {
            const res = await baseUrl.delete(`users/${id}`)

            console.log(res.data)
        } catch (e) {
            console.log(e.response.data)
        }
    }
    return (
        <>
            <div>
                <h1 className="text-center text-2xl font-medium">{user_id}</h1>
                <div>
                    <div className="mt-5 ">
                        <div className=" flex justify-between mb-2">
                            <h1 className="text-xl font-medium ">Total User: <span>{totalUser}</span></h1>

                            <div className="">
                                <button onClick={() => nav('/users/add')} type="submit" className="border rounded-full px-3 py-1 cursor-pointer">Add User</button>
                            </div>
                        </div>
                        {users.map((a) => (
                            <div className="bg-white rounded-2xl border p-5 mb-1">
                                <p>Username: <span>{a.username}</span></p>
                                <p>Created at: <span>{a.created_at}</span></p>
                                <p>Last Login at: <span>{a.last_login_at}</span></p>
                                <div className="w-full mt-3 flex justify-end gap-3">
                                    <button onClick={() => nav(`/users/${a.username}/${a.id}`)} type="submit" className="border rounded-full px-3 py-1 cursor-pointer">Edit</button>
                                    <button onClick={() => nav(`/users/${a.username}`)} type="submit" className="border rounded-full px-3 py-1 cursor-pointer">Detail</button>
                                    <button onClick={() => {confirm('are you sure'); handleDelete(a.id); }} type="submit" className="border bg-black text-white rounded-full px-3 py-1 cursor-pointer">delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
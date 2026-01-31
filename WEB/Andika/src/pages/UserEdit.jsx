import { useEffect, useState } from "react"
import { baseUrl } from "../api/base"
import { useParams } from "react-router-dom"

export default function UserEdit() {
    const [username, setUsername] = useState('')
    const [loading, setLoading] = useState('Submit')
    const [status, setStatus] = useState('')
    const [message, setMessage] = useState('')
    const [error, setError] = useState([])

    const { usernameParam } = useParams()
    const {user_id} = useParams()

    useEffect(() => {
        fetchUser()
    }, [])

    const fetchUser = async () => {
        try {
            const res = await baseUrl.get(`users/${usernameParam}`)
            setUsername(res.data.username)

            console.log(res.data)
        } catch (e) {
            console.log(e.response.data)
        }
    }

    const handleEdit = async (e) => {
        e.preventDefault()
        setLoading('Submitting')
        try {
            const res = await baseUrl.put(`users/${user_id}`, {username})

            console.log(res.data)
            setMessage('user updated')
            setStatus('success')
            fetchUser()
        } catch (e) {
            console.log(e.response.data)
            setStatus('')
            setMessage(e.response.data.message)
        } finally {
            setLoading('Submit')
        }
    }
    return (
        <>
            <div className="bg-white p-5 rounded-lg">
                <form onSubmit={handleEdit} action="">
                    {status != 'success' && message && (
                        <div className="bg-red-400 p-5 rounded-lg">
                            <div className="flex justify-between gap-3">
                                <p>{message}</p>
                                <p onClick={() => setMessage('')} className="cursor-pointer">x</p>
                            </div>
                        </div>
                    )}
                    {status == 'success' && message && (
                        <div className="bg-green-400 p-5 rounded-lg">
                            <div className="flex justify-between">
                                <p>{message}</p>
                                <p onClick={() => setMessage('')} className="cursor-pointer">x</p>
                            </div>
                        </div>
                    )}
                    <h1 className="text-center text-2xl font-medium">Add User</h1>
                    <div>
                        <div className="w-full flex flex-col">
                            <label htmlFor="">Username</label>
                            {error?.username?.map((e) => (
                                <p className="text-red-500">{e}</p>
                            ))}
                            <input className="p-1 border rounded-lg" type="text"
                                value={username} onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                        <div className="w-full mt-3 flex justify-end">
                            <button type="submit" className="border rounded-full px-3 py-1 cursor-pointer">{loading}</button>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}
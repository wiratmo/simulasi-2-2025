import { useState } from "react"
import { baseUrl } from "../api/base"
import { useNavigate } from "react-router-dom"

export default function Register() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState('Submit')
    const [status, setStatus] = useState('')
    const [message, setMessage] = useState('')
    const [error, setError] = useState([])
    const nav = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading('Submitting')
        try {
            const res = await baseUrl.post('auth/signup', { username, password })
            console.log(res.data)
            if (res.status == 201) {
                setStatus('success')
                setMessage(res.data.message)
                localStorage.setItem('token', res.data.token)
                localStorage.setItem('role', res.data.role)
                nav('/')
            }
        } catch (e) {
            console.log(e.response.data)
            if (e.response.data.error == 'User registration failed') {
                setMessage('username already exists!')
            } else {
                setMessage(e.response.data.message)
            }
            setStatus('')
        } finally {
            setLoading('Submit')
        }
    }

    return (
        <>
            <div className="w-full min-h-screen flex justify-center items-center">
                <div className="border min-w-[20%] rounded-2xl w-fit p-10">
                    <form onSubmit={handleSubmit} action="">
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
                        <h1 className="text-center text-2xl font-medium">Register</h1>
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
                            <div className="w-full mt-3 flex flex-col">
                                <label htmlFor="">Password</label>
                                {error?.password?.map((e) => (
                                    <p className="text-red-500">{e}</p>
                                ))}
                                <input className="p-1 border rounded-lg" type="text"
                                    value={password} onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                            <div className="w-full mt-3 flex justify-end gap-3">
                                <button type="submit" className="border rounded-full px-3 py-1 cursor-pointer">{loading}</button>
                                <button onClick={() => nav('/login')} type="submit" className="border rounded-full px-3 py-1 cursor-pointer">Login</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}
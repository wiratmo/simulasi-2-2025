import { useState } from "react"
import { baseUrl } from "../api/base"
import { useNavigate } from "react-router-dom"

export default function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState('Login')
    const [status, setStatus] = useState('')
    const [message, setMessage] = useState('')
    const [error, setError] = useState([])
    const nav = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading('Logging-in')
        try {
            const res = await baseUrl.post('auth/signin', {
                username: username,
                password: password
            })

            console.log('res', res)
            if (res.status == 200) {
                localStorage.setItem('token', res.data.token)
                localStorage.setItem('role', res.data.role)
                nav('/')
            }
        } catch (e) {
            console.log(e.response.data)
            if (e.response.data.status == 'invalid') {
                setStatus('invalid')
                setError(e.response.data.message)
            } else {
                setStatus('error')
                setMessage(e.response.data.message)

            }
        } finally {
            setLoading('Login')
        }
    }
    return (
        <>
            <div className="w-full min-h-screen flex justify-center items-center">
                <div className="border min-w-[20%] rounded-2xl w-fit p-10">
                    <form onSubmit={handleLogin} action="">
                        {status == 'error' && message && (
                            <div className="bg-red-400 p-5 rounded-lg ">
                                <div className="flex justify-between gap-3">
                                    <p>{message}</p>
                                    <p onClick={() => setMessage('')} className="cursor-pointer">x</p>
                                </div>
                            </div>
                        )}
                        <h1 className="text-center text-2xl font-medium">Login</h1>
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
                                <button onClick={() => nav('/register')} type="submit" className="border rounded-full px-3 py-1 cursor-pointer">Register</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}
import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"
import { baseUrl } from "../utils/api"
import { redirect, useNavigate } from "react-router-dom"

export default function Home() {
    const navigate = useNavigate()
    const [user, setUser] = useState({})
    const [loading, setLoading] = useState(false)
    const [isAdmin, setIsAdmin] = useState(false)
    const token = localStorage.getItem('token')
    const role = localStorage.getItem('role')

    console.log(isAdmin)

    useEffect(() => {
        if (loading) {
            document.title = 'loading'
        } else {
            document.title = 'home'
        }
    }, [loading])

    useEffect(() => {
        if (!token) {
            navigate('/login')
        }
        if (role === 'administrator') {
            setIsAdmin(true)
        }
        getUser()
    }, [])

    const getUser = async () => {
        setLoading(true)
        try {
            const res = await axios.get(baseUrl + '/user', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setUser(res.data)
        } catch (e) {
            const message = e.response.data.message
            if (e.response) {
                if(message === 'Unauthenticated.'){
                    navigate('/login')
                    return
                }
                alert(message)
            } else {
                alert('terjadi kesalahan di server, huhu')
            }
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        if (!confirm('apakah anda yakin?')) {
            return
        }
        try {
            const res = await axios.post(baseUrl + '/auth/signout', '', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            console.log(res.data)
            alert('logout berhasil')
            navigate('/login')
        } catch (e) {
            const message = e.response.data.message
            if (e.response) {
                alert(message)
            } else {
                alert('terjadi kesalahan di server, huhu')
            }
        } finally {
            setLoading(true)
        }
    }

    return (
        <div className="flex flex-col gap-2 items-center justify-center w-full h-screen">
            <div className="flex flex-col gap-2">
                <h1>Hi {user.username}!</h1>
                <button onClick={() => handleLogout()} className="bg-red-500 text-white p-2 rounded">Logout</button>
            </div>
            <div className={!isAdmin ? "hidden" : "flex gap-2"}>
                <button onClick={() => navigate('/list-admin')} className="border p-2 rounded">List admin</button>
                <button onClick={() => navigate('/list-user')} className="border p-2 rounded">List user</button>
            </div>
                <button onClick={() => navigate('/games')} className="border p-2 rounded">Discover games</button>
        </div>
    )
}
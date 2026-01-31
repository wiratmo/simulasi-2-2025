import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"
import { baseUrl } from "../utils/api"
import { redirect, useNavigate } from "react-router-dom"

export default function ListUser() {
    const navigate = useNavigate()
    const [users, setusers] = useState([])
    const [loading, setLoading] = useState(false)
    const token = localStorage.getItem('token')
    const role = localStorage.getItem('role')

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
        if (!role === 'administrator') {
            navigate('/')
        }
        getUser()
    }, [])

    const getUser = async () => {
        setLoading(true)
        try {
            const res = await axios.get(baseUrl + '/users', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setusers(res.data.content)
        } catch (e) {
            const message = e.response.data.message
            if (e.response) {
                if(message === 'Unauthenticated.'){
                    navigate('/login')
                    return
                }
                if (e.response.status === 403) {
                    alert(message)
                    navigate('/')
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

    return (
        <div className="flex flex-col gap-5">
            <div className="flex justify-between w-full">
                <button onClick={() => navigate('/')} className="border p-2 rounded m-5">kembali</button>
                <button onClick={() => navigate('/admin/create-user')} className="border p-2 rounded m-5">+</button>
            </div>
            <div className="flex flex-wrap gap-2 items-center justify-center w-full mt-5">
                {
                    users.map((user, index) => (
                        <div key={index} onClick={() => navigate(`/profile/${user.username}/${user.id}`)} className="flex flex-col border p-2 rounded">
                            <span>Username: {user.username}</span>
                            <span>created at: {user.created_at}</span>
                            <span>last login: {user.last_login_at}</span>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
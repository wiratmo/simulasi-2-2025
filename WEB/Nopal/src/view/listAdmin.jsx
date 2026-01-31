import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"
import { baseUrl } from "../utils/api"
import { redirect, useNavigate } from "react-router-dom"

export default function ListAdmin() {
    const navigate = useNavigate()
    const [admins, setAdmins] = useState([])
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
        getAdmin()
    }, [])

    const getAdmin = async () => {
        setLoading(true)
        try {
            const res = await axios.get(baseUrl + '/admins', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setAdmins(res.data.content)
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

            <button onClick={() => navigate('/')} className="border p-2 rounded m-5">kembali</button>
            <div className="flex flex-wrap gap-2 items-center justify-center w-full mt-5">
                {
                    admins.map((admin, index) => (
                        <div key={index} className="flex flex-col border p-2 rounded">
                            <span>Username: {admin.username}</span>
                            <span>created at: {admin.created_at}</span>
                            <span>last login: {admin.last_login_at}</span>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
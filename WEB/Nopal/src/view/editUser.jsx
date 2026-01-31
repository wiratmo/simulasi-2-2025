import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"
import { baseUrl } from "../utils/api"
import { useNavigate, useParams } from "react-router-dom"

export default function EditUser() {
    const navigate = useNavigate()
    const { username, id } = useParams()
    const [users, setUsers] = useState([])
    const [input, setInput] = useState()
    const [loading, setLoading] = useState(false)
    const token = localStorage.getItem('token')

    useEffect(() => {
        if (loading) {
            document.title = 'loading'
        } else {
            document.title = 'edit user'
        }
    }, [loading])

    const handleChange = async (event) => {
        const name = event.target.name
        const value = event.target.value
        setInput((values) => ({ ...values, [name]: value }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setLoading(true)
        try {
            const res = await axios.put(baseUrl + '/users/' + id, input, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            alert('berhasil')
            navigate('/list-user')
        } catch (e) {
            const message = e.response.data.error
            if (e.response) {
                if(message === 'Unauthenticated.' || e.response.status === 400){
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
        <div className="flex flex-col items-center justify-center w-full h-screen">
            <h1>username: {username}</h1>
            <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center bg-gray-400 rounded-2xl p-5">
                <label htmlFor="username">Username</label>
                <input type="text" name="username" onChange={handleChange} className="bg-white rounded" />
                <button type="submit" className="bg-white rounded mt-5 px-5">edit</button>
                <button type="button" onClick={() => navigate('/list-user')} className="bg-white rounded mt-5 px-5">Kembali</button>
            </form>
        </div>
    )
}
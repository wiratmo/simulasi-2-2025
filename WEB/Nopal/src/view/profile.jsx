import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"
import { baseUrl } from "../utils/api"
import { redirect, useNavigate, useParams } from "react-router-dom"

export default function Profile() {
    const navigate = useNavigate()
    const { username, id } = useParams()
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
            const res = await axios.get(baseUrl + '/users/' + username, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setusers(res.data)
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

    const handleDelete = async() => {
        setLoading(true)
        try{
            const res = await axios.delete(baseUrl+'/users/'+ id, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            alert('user berhasil di hapus')
            navigate('/list-user')
        }catch(e){
            const message = e.response.data.message
            if (e.response) {
                if (e.response.status === 403) {
                    alert(message)
                    navigate('/')
                    return
                }
                alert(message)
            } else {
                alert('terjadi kesalahan di server, huhu')
            }
        }finally{
            setLoading(true)
        }
    }

    return (
        <div className="flex flex-col gap-5">
            <div className="flex justify-between w-full">
                <button onClick={() => navigate('/list-user')} className="border p-2 rounded m-5">kembali</button>
                <div className="flex">
                    <button onClick={() => navigate(`/admin/edit-user/${users.username}/${id}`)} className="border p-2 rounded my-5 mx-2">edit</button>
                    <button onClick={() => handleDelete()} className="border p-2 rounded my-5 mx-2">delete</button>
                </div>
            </div>
            <div className="flex flex-wrap gap-2 items-center justify-center w-full mt-5">
                <div className="flex flex-col border p-2 rounded">
                    <h1 className="font-bold">Username: {users.username}</h1>
                    <div className="flex flex-col">
                        <h1 className="font-bold">Author Games:</h1>
                        {
                            users?.authorGames?.map((author, index) => (
                                <div key={index}>
                                    <h3>slug: {author.slug}</h3>
                                    <h3>title: {author.title}</h3>
                                    <h3>description: {author.description}</h3>
                                </div>
                            ))
                        }
                        <br />
                        <h1 className="font-bold">High scores:</h1>
                        {
                            users?.highscores?.map((score, index) => (
                                <div key={index}>
                                    <h2 className="font-semibold">Game:</h2>
                                    <h3>slug: {score.game.slug}</h3>
                                    <h3>title: {score.game.title}</h3>
                                    <h3>description: {score.game.description}</h3>
                                    <h2 className="font-semibold">Score: {score.score}</h2>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}
import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"
import { baseUrl, baseUrlImg } from "../utils/api"
import { redirect, useNavigate } from "react-router-dom"

export default function Games() {
    const navigate = useNavigate()
    const [games, setGames] = useState([])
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
        getGames()
    }, [])

    const getGames = async () => {
        setLoading(true)
        try {
            const res = await axios.get(baseUrl + '/games', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setGames(res.data.content)
        } catch (e) {
            const message = e.response.data.message
            if (e.response) {
                if (message === 'Unauthenticated.') {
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
                <button onClick={() => navigate('/games-create')} className="border p-2 rounded m-5">+</button>
            </div>
            <div className="flex flex-wrap gap-2 items-center justify-center w-full mt-5">
                {
                    games.map((game, index) => (
                        <div key={index} onClick={() => navigate(`/games-detail/${game.slug}`)} className="flex flex-col border p-2 rounded">
                            <img src={baseUrlImg + game.thumbnail} alt={baseUrlImg + game.thumbnail} />
                            <span>slug: {game.slug}</span>
                            <span>title: {game.title}</span>
                            <span>description: {game.description}</span>
                            <span>upload: {game.uploadTimestamp}</span>
                            <span>author: {game.author}</span>
                            <span className="font-semibold">score: {game.scoreCount}</span>
                            <span className="text-blue-500" onClick={() => window.location.href = baseUrlImg + game.gamePath}>link: {baseUrlImg + game.gamePath}</span>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
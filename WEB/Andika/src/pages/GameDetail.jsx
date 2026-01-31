import { useEffect, useState } from "react"
import { baseUrl } from "../api/base"
import { useParams } from "react-router-dom"

export default function GameDetail() {
    const [game, setGame] = useState({})

    const { slug } = useParams()

    useEffect(() => {
        fetchGame()
    }, [])

    const fetchGame = async () => {
        try {
            const res = await baseUrl.get(`game/${slug}`)

            setGame(res.data)
            console.log(res.data)
        } catch (e) {
            console.log(e.response.data)
        }
    }
    return (
        <>
            <div className="bg-white rounded-2xl border p-5 mb-1">
                <p className="font-medium">Title: <span className="font-normal">{game.slug}</span></p>
                <img src={`http://192.168.106.99${game.thumbnail}`} alt="" />
                <p className="font-medium">Descripton: <span className="font-normal">{game.description}</span></p>
                <p className="font-medium">upload date: <span className="font-normal">{game.uploadTimestamp}</span></p>
                <p className="font-medium">Author: <span className="font-normal">{game.author}</span></p>
                <p className="font-medium">score count: <span className="font-normal">{game.scoreCount}</span></p>
                <p className="font-medium">Game path: <a className="font-normal" href={`http://192.168.106.99${game.gamePath}`}>{`http://192.168.106.99${game.gamePath}`}</a></p>
            </div>
        </>
    )
}
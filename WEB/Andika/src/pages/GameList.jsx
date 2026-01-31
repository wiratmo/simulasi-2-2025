import { useEffect, useState } from "react"
import { baseUrl } from "../api/base"
import { useNavigate, useParams } from "react-router-dom"

export default function GameList() {
    const [games, setGames] = useState([])
    const [totalElements, setTotalElements] = useState([])
    const nav = useNavigate()

    useEffect(() => {
        fetchGames()
    }, [])

    const fetchGames = async () => {
        try {
            const res = await baseUrl.get('games')

            setGames(res.data.content)
            setTotalElements(res.data.totalElements)
        } catch (e) {
            console.log(e.response.data)
        }
    }
    return (
        <>
            <div className=" flex justify-between mb-2">
                <h1 className="text-xl font-medium ">Total Game: <span>{totalElements}</span></h1>
                <div className="">
                    <button onClick={() => nav('/games/add')} type="submit" className="border rounded-full px-3 py-1 cursor-pointer">Add Game</button>
                </div>
            </div>
            {games?.map((g) => (
                <div className="bg-white rounded-2xl border p-5 mb-1">
                    <p className="text-2xl font-medium">{g.title}</p>
                    <img src={`http://192.168.106.99${g.thumbnail}`} alt="" />
                    <p>{g.scoreCount}</p>
                    <p>{g.description}</p>
                    <div className="w-full mt-3 flex justify-end gap-3">
                        <button onClick={() => nav(`/games/${g.slug}`)} type="submit" className="border rounded-full px-3 py-1 cursor-pointer">Detail</button>
                    </div>
                </div>
            ))}
        </>
    )
}
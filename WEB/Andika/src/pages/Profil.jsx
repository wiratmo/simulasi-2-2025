import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { baseUrl } from "../api/base"

export default function Profil() {
    const [user, setUser] = useState({})
    const { username } = useParams()
    useEffect(() => {
        fetchUser()
    }, [])

    const fetchUser = async () => {
        try {
            const res = await baseUrl.get(`users/${username}`)
            setUser(res.data)

            console.log(res.data)
        } catch (e) {
            console.log(e.response)
        }
    }
    return (
        <>
            <div className="bg-white rounded-2xl border p-5 mb-1">
                <p className="font-medium">Username: <span>{user.username}</span></p>
                {user.authorGames && (
                    <div>
                        <p className="font-medium">Authored games: </p>
                        {user?.authorGames?.map((g) => (
                            <div className="bg-gray-50 border rounded p-1 mb-1">
                                <p className="font-medium">{g.title}</p>
                                <p>{g.description}</p>
                            </div>
                        ))}
                    </div>
                )}
                {user.highscores && (
                    <div className="mt-5">
                        <p className="font-medium">High Score: </p>
                        {user?.highscores?.map((g) => (
                            <>
                                <div className="bg-gray-50 border rounded p-1 mb-1">
                                    <p className="font-medium"  >{g.game.title}</p>
                                    <p >{g.game.description}</p>
                                    <p >score: {g.score}</p>
                                    <p >date: {g.timestamp}</p>
                                </div>

                            </>
                        ))}
                    </div>
                )}
            </div>
        </>
    )
}
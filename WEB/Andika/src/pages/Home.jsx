import { useEffect, useState } from "react"
import { baseUrl } from "../api/base"

export default function Home() {
    const [loginInfo, setInfo] = useState({})

    useEffect(() => {
        fetchInfo()
    }, [])

    const fetchInfo = async () => {
        try {
            const res = await baseUrl.get('user')
            setInfo(res.data)
        } catch (e) {
            console.log(e.response.data)
        }
    }
    return (
        <>
            <div className="p-5">
                <h1 className="text-center font-medium text-2xl mb-5">Wellecome</h1>
                <div className="bg-green-50 rounded-2xl border p-5">
                    <h1 className="text-center font-medium text-2xl mb-1">Login Info</h1>
                    <div>Username: <span>{loginInfo.username}</span></div>
                    <div>Last Login: <span>{loginInfo.last_login_at}</span></div>
                </div>
            </div>
        </>
    )
}
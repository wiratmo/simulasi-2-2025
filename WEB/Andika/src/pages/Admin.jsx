import { useEffect, useState } from "react"
import { baseUrl } from "../api/base"

export default function Admin() {
    const [admins, setAdmin] = useState([])
    const [totalAdmin, setTotalAdmin] = useState([])

    useEffect(() => {
        fetchAdmin()
    }, [])

    const fetchAdmin = async () => {
        try {
            const res = await baseUrl.get('admins')

            console.log(res.data)
            setTotalAdmin(res.data.totalElements)
            setAdmin(res.data.content)
        } catch (e) {
            console.log(e.response.data)
        }
    }
    return (
        <>
            <div>
                <h1 className="text-center text-2xl font-medium">List Admin</h1>
                <div>
                    <div className="mt-5 ">
                        <h1 className="text-xl font-medium mb-1">Total Admin: <span>{totalAdmin}</span></h1>
                        {admins.map((a) => (
                            <div className="bg-white rounded-2xl border p-5 mb-1">
                                <p>Username: <span>{a.username}</span></p>
                                <p>Created at: <span>{a.created_at}</span></p>
                                <p>Last Login at: <span>{a.last_login_at}</span></p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
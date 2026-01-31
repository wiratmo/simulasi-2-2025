import { useState } from "react"
import { baseUrl } from "../../api/base"
import { useNavigate } from "react-router-dom"

export default function Main({ children }) {
    const [loading, setLoading] = useState('Logout')
    const nav = useNavigate()
    const role = localStorage.getItem('role')

    const handleLogout = async () => {
        setLoading('Logging-out')
        try {
            const res = await baseUrl.post('auth/signout')

            if (res.status == 200) {
                localStorage.removeItem('token')
                nav('/login')
            }
        } catch (e) {
            console.log(e.response.data)
        } finally {
            setLoading('Logout')
        }
    }
    return (
        <>
            <div className="w-full p-5 bg-amber-100 ">
                <div className="flex justify-between items-center">
                    <div onClick={() => nav('/')} className="cursor-pointer font-medium text-2xl">Home</div>
                    <div>
                        <div className="w-full mt-3 flex justify-end gap-3">
                            {role == 'administrator' && (
                                <>
                                    <button onClick={() => nav('/users')} type="submit" className="border rounded-full px-3 py-1 cursor-pointer">List User</button>
                                    <button onClick={() => nav('/admins')} type="submit" className="border rounded-full px-3 py-1 cursor-pointer">List Admin</button>
                                </>
                            )}
                            <button onClick={() => nav('/games')} type="submit" className="border rounded-full px-3 py-1 cursor-pointer">Games</button>
                            <button onClick={() => { handleLogout(); }} type="submit" className="bg-black text-white border rounded-full px-3 py-1 cursor-pointer">{loading}</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-amber-100 mt-20 mx-20 p-10 rounded-3xl shadow-2xl min-h-screen">
                {children}
            </div>
        </>
    )
}
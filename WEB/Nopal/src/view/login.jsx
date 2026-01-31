import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"
import { baseUrl } from "../utils/api"
import { useNavigate } from "react-router-dom"

export default function Login() {
    const navigate = useNavigate()
    const [input, setInput] = useState()
    const [loading, setLoading] = useState(false)
    
    useEffect(() => {
        if(loading){
            document.title = 'loading'
        }else{
            document.title = 'login'
        }
    }, [loading])
    
    const handleChange = async(event) => {
        const name = event.target.name
        const value = event.target.value
        setInput((values) => ({...values, [name]:value}))
    }

    const handleSubmit = async(event) => {
        event.preventDefault()
        setLoading(true)
        try{
            const res = await axios.post(baseUrl+'/auth/signin', input)
            console.log(res.data)
            localStorage.setItem('token', res.data.token)
            localStorage.setItem('role', res.data.role)
            alert('login berhasil')
            navigate('/')
        }catch(e){
            const message = e.response.data.message
            if(e.response){
                alert(message)
            }else{
                alert('terjadi kesalahan di server, huhu')
            }
        }finally{
            setLoading(false)
        }
    }

    return (
        <div className="flex items-center justify-center w-full h-screen">
            <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center bg-gray-400 rounded-2xl p-5">
                <label htmlFor="username">Username</label>
                <input type="text" name="username" onChange={handleChange} className="bg-white rounded" />
                <label htmlFor="password">Password</label>
                <input type="text" name="password" onChange={handleChange} className="bg-white rounded" />
                <button type="submit" className="bg-white rounded mt-5 px-5">Login</button>
                <button onClick={() => navigate('/register')} type="button" className="bg-white rounded mt-5 px-5">Register</button>
            </form>
        </div>
    )
}
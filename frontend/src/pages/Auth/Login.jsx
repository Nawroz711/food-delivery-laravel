import { useState } from "react"
import { NavLink } from 'react-router-dom'
import axios from 'axios'

export default function Login() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const Login = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/login', {
                email, password
            })
        }
        catch (e) {
            console.log(e);
        }
    }

    return (
        <div className="mt-12">
            <div>
                <span className="text-primary font-bold">Login</span>
            </div>
            <form onSubmit={Login} className="text-normal mt-8 text-center mx-auto inline-grid">
                <input onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="border border-gray text-normal font-normal px-4 py-2 w-[25vw]" />
                <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="border border-gray text-normal font-normal px-4 py-2 w-[25vw] mt-4" />

                <button className="bg-primary cursor-pointer hover:opacity-50 text-white font-medium py-2 mt-6">Login</button>
                <span className="text-sm font-thing text-gray-500 mt-4 underline cursor-pointer">
                    <NavLink to='/signup'>Create Account</NavLink>
                </span>
            </form>

        </div>
    )
}

import { useState } from "react"
import { NavLink } from 'react-router-dom'
// import axios from "axios";
import axiosClient from '../../axiosClient.js'

export default function Signup() {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const Signup = async (e) => {
        e.preventDefault();
        try {
            await axiosClient.post('/signup', {
                name, email, password
            })

        }
        catch (e) {
            console.log(e);
        }
    }

    return (
        <div className="mt-12">
            <div>
                <span className="text-primary font-bold">Signup</span>
            </div>
            <form onSubmit={Signup} className="text-normal mt-8 text-center mx-auto inline-grid">
                <input onChange={(e) => setName(e.target.value)} type="text" placeholder="Full Name" className="border border-gray text-normal font-normal px-4 py-2 w-[25vw]" />

                <input onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="border border-gray text-normal font-normal px-4 py-2 w-[25vw] mt-4" />

                <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="border border-gray text-normal font-normal px-4 py-2 w-[25vw] mt-4" />

                <button className="bg-primary cursor-pointer hover:opacity-50 text-white font-medium py-2 mt-6">Signup</button>
                <span className="text-sm font-thing text-gray-500 mt-4 underline cursor-pointer">
                    <NavLink to='/login'><span>Login</span></NavLink>
                </span>
            </form>

        </div>
    )
}

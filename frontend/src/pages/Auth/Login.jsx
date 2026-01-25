import { useState } from "react"
import { NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import axiosClient from '../../axiosClient'

export default function Login() {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const handleLogin = async (e) => {
    e.preventDefault()
    setErrors({})

    try {
      const { data } = await axiosClient.post('/login', {
        email,
        password
      })

      // Save token
      localStorage.setItem('ACCESS_TOKEN', data.token)
      
      toast.success('Login successful 🎉')

      navigate('/auth/dashboard') // redirect after login
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors)
        toast.error('Validation error')
      } else if (err.response?.status === 401) {
        toast.error('Invalid email or password')
      } else {
        toast.error('Something went wrong')
      }
    }
  }

  return (
    <div className="mt-12">
      <div>
        <span className="text-primary font-bold">Login</span>
      </div>

      <form onSubmit={handleLogin} className="text-normal mt-8 text-center mx-auto inline-grid">

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray px-4 py-2 w-[25vw]"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email[0]}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray px-4 py-2 w-[25vw] mt-4"
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password[0]}</p>}

        <button className="bg-primary hover:opacity-50 text-white font-medium py-2 mt-6">
          Login
        </button>

        <span className="text-sm text-gray-500 mt-4 underline">
          <NavLink to="/signup">Create Account</NavLink>
        </span>

      </form>
    </div>
  )
}

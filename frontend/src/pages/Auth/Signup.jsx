import { useState } from "react"
import { NavLink } from "react-router-dom"
import axiosClient from "../../axiosClient"
import { toast } from "sonner"

export default function Signup() {

  const [errors, setErrors] = useState({})

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirmation, setPasswordConfirmation] = useState("")

  const handleSignup = async (e) => {
    e.preventDefault()
    setErrors({})

    try {
      const res = await axiosClient.post("/signup", {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      })

      // ✅ success notification
      toast.success("Account created successfully 🎉")

      // store token if needed
      localStorage.setItem("token", res.data.token)

      console.log(res.data)

    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors)

        // show first validation error in toast
        const firstError = Object.values(err.response.data.errors)[0][0]
        toast.error(firstError)
      } else {
        toast.error("Something went wrong")
      }
    }
  }

  return (
    <div className="mt-12">
      <div>
        <span className="text-primary font-bold">Signup</span>
      </div>

      <form
        onSubmit={handleSignup}
        className="text-normal mt-8 text-center mx-auto inline-grid"
      >
        <input
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Full Name"
          className="border px-4 py-2 w-[25vw]"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name[0]}</p>}

        <input
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="Email"
          className="border px-4 py-2 w-[25vw] mt-4"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email[0]}</p>}

        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
          className="border px-4 py-2 w-[25vw] mt-4"
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password[0]}</p>}

        <input
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          type="password"
          placeholder="Confirm Password"
          className="border px-4 py-2 w-[25vw] mt-4"
        />

        <button className="bg-primary hover:opacity-80 text-white font-medium py-2 mt-6">
          Signup
        </button>

        <span className="text-sm text-gray-500 mt-4 underline cursor-pointer">
          <NavLink to="/login">Login</NavLink>
        </span>
      </form>
    </div>
  )
}

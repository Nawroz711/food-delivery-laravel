import { Routes, Route } from "react-router-dom"
import { Toaster } from "sonner"

import Navbar from "./components/Navbar"

// pages
import Home from "./pages/Home/Home"
import Menu from "./pages/Home/Menu"
import Category from "./pages/Home/Category"
import Branches from "./pages/Home/Branches"
import Login from "./pages/Auth/Login"
import Signup from "./pages/Auth/Signup"

export default function App() {
  return (
    <>
      {/* 🔔 Sonner (GLOBAL) */}
      <Toaster position="top-right" richColors />

      <Navbar />

      <div className="text-center mt-4 text-2xl font-semibold">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/category" element={<Category />} />
          <Route path="/branches" element={<Branches />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </>
  )
}

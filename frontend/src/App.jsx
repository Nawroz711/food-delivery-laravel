import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import Menu from './pages/Home/Menu'
import Category from './pages/Home/Category'
import Branches from './pages/Home/Branches'
import Login from './pages/Auth/Login'
import Navbar from './components/Navbar'
import Signup from './pages/Auth/Signup'

export default function App() {

  return <div className="text-center mt-4 text-2xl font-semibold">
    <Navbar />
    <Routes>
      {/* homepage routes */}
      <Route path="/" element={<Home />}>Home</Route>
      <Route path="/menu" element={<Menu />}>Menu</Route>
      <Route path="/category" element={<Category />}>Category</Route>
      <Route path="/branches" element={<Branches />}>Branches</Route>
      {/* auth page routes */}
      <Route path="/login" element={<Login />}>Login</Route>
      <Route path="/signup" element={<Signup />}>Signup</Route>
    </Routes>
  </div>
}
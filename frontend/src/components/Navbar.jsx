import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {

    const [isLoggedIn , setIsLoggedIn] = useState(localStorage.getItem('ACCESS_TOKEN') ?? '')

    useEffect(() => {
        setIsLoggedIn(localStorage.getItem('ACCESS_TOKEN'))
    } , [])

    return (
        <div>
            <div className='flex justify-between items-center px-8'>
                <div className="logo-div">
                    <span className='bg-primary text-white text-[2.3vh] px-1'>Food <span className='bg-white text-black text-[2.3vh] px-1'>Time</span></span>
                </div>
                <div>
                    <ul className='flex gap-x-8 text-[2.3vh] font-normal'>
                        <li><NavLink to='/'>Home</NavLink></li>
                        <li><NavLink to='/menu'>Menu</NavLink></li>
                        <li><NavLink to='/category'>Category</NavLink></li>
                        <li><NavLink to='/branches'>Branches</NavLink></li>
                    </ul>
                </div>
                <div className='mt-2'>
                    <NavLink to='/login'>
                        <button className='text-[2.3vh] font-normal bg-primary text-white px-6 py-2 cursor-pointer hover:opacity-60'>
                            { isLoggedIn ?  'Profile' : 'Login' }
                        </button>
                    </NavLink>
                </div>
            </div>
            <hr className='mt-4' />
        </div>
    )
}

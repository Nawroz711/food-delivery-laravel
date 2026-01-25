import { NavLink } from "react-router-dom";

export default function Sidebar() {
    return (
        <div>
            <ul className='flex gap-x-8 text-[2.3vh] font-normal px-4 bg-red-500 py-4'>
                <li><NavLink to='/auth/food-category/create'>Food Categories</NavLink></li>
            </ul>
        </div>
    )
}

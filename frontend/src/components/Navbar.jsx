import logo from '../assets/Barg/photos/Logo.png'

export default function Navbar() {
  return (
    <div>
        <div className="logo-div">
            <img src={logo} className='w-[10vw] mx-3' />
        </div>
        <div>
            <ul>
                <li>Home</li>
            </ul>
        </div>
    </div>
  )
}

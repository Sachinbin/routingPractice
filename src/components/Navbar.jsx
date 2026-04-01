import React from 'react'
import { useContext } from 'react'
import { TheamStore } from '../context/MyContext'

const Navbar = () => {
    let {setSideBar}=useContext(TheamStore)
    return (
        <div >
            <nav className='flex justify-between px-6 item-center h-15 shadow-2xl'>
                <div onClick={()=>setSideBar((prevs)=>!prevs)}  className='flex gap-4 items-center'>
                    <i  className="fa-solid fa-bars"></i>
                    <input className='border-none outline-none w-66 px-4 py-1 rounded-2xl bg-blue-50' type="text" placeholder='Search' />
                    <p>Menu <i className="fa-solid fa-chevron-down"></i></p>
                    <p>Resources <i className="fa-solid fa-chevron-down"></i></p>

                </div>
                <div className='flex items-center gap-5'>
                    <i className="fa-regular fa-bell"></i>
                    <i className="fa-regular fa-message"></i>
                    <img className='h-10' src="https://demo.adminkit.io/img/avatars/avatar.jpg" alt="" />
                </div>
            </nav>
        </div>
    )
}

export default Navbar

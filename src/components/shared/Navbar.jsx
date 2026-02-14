import React from 'react'
import { SiCoffeescript } from 'react-icons/si'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    const links = <>
        <NavLink ><li>Home</li></NavLink>
        <NavLink><li>Products</li></NavLink>
        <NavLink><li>Service</li></NavLink>
        <NavLink><li>About Us</li></NavLink>
    </>
    return (
   
            <div className="navbar bg-base-100 shadow-sm px-20 max-w">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52  p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <a className="btn btn-ghost text-xl"><SiCoffeescript className='text-3xl text-teal-600' />Cha Khor</a>
                </div>
                
                <div className="navbar-end">
                    <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal gap-4 px-1">
                        {links}
                    </ul>
                </div>
                    <a className="btn">Button</a>
                </div>
            </div>
       
    )
}

export default Navbar
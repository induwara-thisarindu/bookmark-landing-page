import React from 'react'
import logo from './assets/images/logo-bookmark.svg'
import './App.css'

function NavBar() {
  return (
    <div className='navbar'>
        <div className="logo">
            <img src={logo} alt="logo" />
        </div>
        <ul>
            <li><a href="#features">FEATURES</a></li>
            <li><a href="#pricing">PRICING</a></li>
            <li><a href="#contact">CONTACT</a></li>
            <li className='loginBtn'><a href="#login">LOGIN</a></li>
        </ul>
    </div>
  )
}

export default NavBar
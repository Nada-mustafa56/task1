import React from 'react'
import { NavLink } from 'react-router-dom'

import "./Navbar.css"

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-bg navbar-expand-lg ">
  <div className="container">
    <NavLink className="navbar-brand text-white fs-1 fw-bolder" to="">START FRAMEWORK</NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
       
        <li className="nav-item">
          <NavLink className="nav-link text-white " to="/about">ABOUT</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white" to="/portfolio">PORTFOLIO</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white" to="/contact">CONTACT</NavLink>
        </li>
        
       
      </ul>
  
    </div>
  </div>
</nav>
    </>
  )
}

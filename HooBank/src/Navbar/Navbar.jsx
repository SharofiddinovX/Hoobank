import React from 'react'
import './Navbar.css'
export const Navbar = () => {
  return (
    <div className="Navbar">
      <div className="nav-logo">
        <img src="./img/logo.svg" alt="" />
        <h4>HooBank</h4>
      </div>
      <div className="nav-links">
        <a href="" className="link">Home</a>
        <a href="" className="link">About Us</a>
        <a href="" className="link">Features</a>
        <a href="" className="link">Solution</a>
      </div>
    </div>
  )
}

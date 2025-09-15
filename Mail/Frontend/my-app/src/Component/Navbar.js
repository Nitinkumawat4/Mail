import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'; 

export default function Navbar() {
  // State to control the collapse
  const [isCollapsed, setIsCollapsed] = useState(true);

  // Function to toggle collapse state
  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  }

  return (
    <>
    <div className="nav-all">
    <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <div>
            <NavLink to="/">
              <img src="./images/logo.png" alt="" className="nav_logo"/>
            </NavLink>
          </div>
          {/* Button for toggling collapse */}
          <button className="navbar-toggler" type="button" onClick={toggleCollapse} aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          {/* Collapse content */}
          <div className={`collapse navbar-collapse ${isCollapsed ? '' : 'show'}`} id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <div className='nav-set'>
                  <NavLink to='/cards' className="btn btn-rounded me-2" id='navbtn'>Home</NavLink>
                  <NavLink to='/adduser' className="btn btn-rounded me-2" id='navbtn'>Add User</NavLink>
                  <NavLink to='/listuser' className="btn btn-rounded me-2" id='navbtn'>List User</NavLink>
                  <NavLink to='/mail' className="btn btn-rounded me-2" id='navbtn'>Mail</NavLink>
                  <NavLink to='/' className="btn btn-rounded me-2" id='navbtn'>Logout</NavLink>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>


    </div>
       
    </>
  )
}

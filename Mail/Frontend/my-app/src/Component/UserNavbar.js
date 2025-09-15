import React from 'react'
import { NavLink } from 'react-router-dom';

export default function UserNavbar() {
  const navigate = useNavigate();
  return (
    <>
     <nav className="navb navbar navbar-expand-lg navbar-dark ">
      <div className="container-fluid ">
        <NavLink to="/" className="navbar-brand mt-2 mb-2">
          <img src="../images/logo.png" alt="Logo" />
        </NavLink>
        <ul className="navbar-nav">
          <li className="nav-item">
            <button style={{cursor:'pointer'}} onClick={()=>navigate('/cards')} className="bn mx-3 mt-2 mb-2">Home</button>
          </li>
          <li className="nav-item">
            <button style={{cursor:'pointer'}} onClick={()=>navigate('/adduser')} className="bn mx-2 mt-2 mb-2">Add User</button>
          </li>
          <li className="nav-item">
            <button style={{cursor:'pointer'}} onClick={()=>navigate('/listuser')} className="bn  mx-2 mt-2 mb-2">List User</button>
          </li>
          <li className="nav-item">
            <button className="bn mx-2 mt-2 mb-2" style={{cursor:'pointer'}} onClick={()=>navigate('/mail')}>Mail</button>
          </li>
          <li className="nav-item">
            <button className="logout-btn mx-2 mt-2 mb-2">Logout</button>
          </li>
        </ul>
      </div>
    </nav>
    
 
    </>
  )
}

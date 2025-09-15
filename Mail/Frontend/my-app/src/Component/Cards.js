import React from 'react';
import { NavLink } from 'react-router-dom'; 
import { useNavigate } from 'react-router-dom'

export default function Cards() {
    const navigate = useNavigate();
  return (
    <>
<nav className="navb navbar navbar-expand-lg navbar-dark">
      <div className="container-fluid ">
        <NavLink to="/" className="navbar-brand mt-2 mb-2">
          <img src="../images/logo.png" alt="Logo" />
        </NavLink>
        <ul className="navbar-nav">
          <li className="nav-item">
            <button className="logout-btn  mt-2 mb-2">Logout</button>
          </li>
        </ul>
      </div>
    </nav>
    <div className="card-box">
    <button onClick={()=>navigate('/adduser')}>
    <span class="box">
      Add User
    </span>
</button >
    <button onClick={()=>navigate('/listuser')}>
    <span class="box">
        List User
    </span>
</button>
    <button onClick={()=>navigate('/mail')}>
    <span class="box">
        Mail
    </span>
</button>
    </div>
   
    </>
  );
}

import React from 'react'
import { Link, NavLink } from 'react-router-dom'; 

export default function Sidebar() {
  return (
    <>
      <div class="sidebar">
    
    <div class="compose-button">
      <Link to={'/compose'}>
      <button>Compose</button>
      </Link>
    </div>
    <div class="menu">
      <ul>
          <hr/>
        <li><a href="#"> <NavLink to= '/inbox'>Inbox</NavLink></a></li>
        <hr/>
        <li><a href="#"><NavLink to= '/starred'>Starred</NavLink></a></li>
        <hr/>
        <li><a href="#"><NavLink to= '/sentmail'>Sent Mail</NavLink></a></li>
        <hr/>
        <li><a href="#"><NavLink to= '/drafts'>Drafts</NavLink></a></li>
        <hr/>
        <li><a href="#"><NavLink to= '/trash'>Trash</NavLink></a></li>
        <hr/>
      </ul>
    </div>
  </div> 
    </>
  )
}

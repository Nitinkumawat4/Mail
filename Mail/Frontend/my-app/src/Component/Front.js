import React from 'react';
import { NavLink } from 'react-router-dom'; 
export default function Front() {
  return (
<>    

      <nav className="navbar navbar-expand-lg py-1 position-relative">
        <div className="container-fluid">
          <marquee className="navbar-brand fs-5 text-white" behavior="scroll" direction="left" scrollamount = "10">
            <img className='icon mx-3' src='../images/logo.png' alt="Logo" />
          </marquee>
        </div>
      </nav>
    <div className="front">
      <div className="card ">
        
        <div className="card-info">

        <div class="cardd">
    <div class="cardd-photo"></div>
    <div class="cardd-title">Welcome<br/>
    </div>
    
</div>
      <div className="common">
      <div className="head">
            <h1 className='px-4 '>ADMIN</h1>
          </div>
          <div className="button-dot">
          <NavLink to='/register' className="button-89 mx-5" role="button"><strong>REGISTER</strong></NavLink>
          <NavLink to='/login' className="button-9" role="button"><strong>LOGIN</strong></NavLink>
          </div>
          
      </div>
       </div>
      </div>
    </div>

</>
       
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
export default function Register() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const [cnfrmpassword, setCnfrmpassword] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      if (password !== cnfrmpassword) {
          setError('Password and Confirm Password do not match');
          return; // Stop execution if passwords don't match
      }

      axios.post('http://localhost:5000/register', { name, email, password })
          .then(result => {
              console.log(result)
              navigate('/login')
          })
          .catch(err => console.log(err));
  };

  return (
    <>
        <nav className="navbar navbar-expand-lg py-1 position-relative">
        <div className="container-fluid">
          <marquee className="navbar-brand fs-5 text-white" behavior="scroll" direction="left" scrollamount = "10">
            <img className='icon mx-3' src='../images/logo.png' alt="Logo" />
          </marquee>
        </div>
      </nav>

      <div className='log'>
     <div class="ccardd ">

      <div class="container">
      <div class="center">
          <h1>REGISTER</h1>
          {error && <div className="alert alert-danger">{error}</div>} 
                    <form method="POST" action="" onSubmit={handleSubmit}>
              <div class="txt_field">
                  <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} required/>
                  <span></span>
                  <label>Name</label>
              </div>
              <div class="txt_field">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} name="email" required/>
                  <span></span>
                  <label>Email</label>
              </div>
              <div class="txt_field">
                  <input type="password" name="password"  value={password} onChange={(e) => setPassword(e.target.value)}  required/>
                  <span></span>
                  <label>Password</label>
              </div>
              <div class="txt_field">
                  <input type="password" name="cnfrmpassword"  value={cnfrmpassword} onChange={(e) => setCnfrmpassword(e.target.value)} required/>
                  <span></span>
                  <label>Confirm Password</label>
              </div>
              <input name="submit" type="Submit" value="Sign Up"/>
              <div class="signup_link">
                  Have an Account ? <a className='' style={{cursor:'pointer'}} onClick={()=>navigate('/login')}>Login Here</a>
              </div>
          </form>
      </div>
  </div>
    
  </div>
</div>
    </>
  )
}

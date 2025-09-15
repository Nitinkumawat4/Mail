import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import { toast } from 'react-toastify';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post('http://localhost:5000/login', { email, password });
      console.log(result);
      if (result.status===201) {
        toast.success(result.data.message);
        navigate('/cards');
      } else {
        // Handle other responses, e.g., result.data contains error messages
      }
    } catch (error) {
      toast.error(error.message)
      console.error("An error occurred:", error);
      // Handle error here, like showing an error message to the user
    }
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
     <div class="ccard ">
  <div class="ccard2">
    <form class="fform" onSubmit={handleSubmit}>
      <p id="heading" ><h1>LOGIN</h1></p>
      <div class="field">
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          height="16"
          width="16"
          xmlns="http://www.w3.org/2000/svg"
          class="input-icon"
        >
          <path
            d="M13.106 7.222c0-2.967-2.249-5.032-5.482-5.032-3.35 0-5.646 2.318-5.646 5.702 0 3.493 2.235 5.708 5.762 5.708.862 0 1.689-.123 2.304-.335v-.862c-.43.199-1.354.328-2.29.328-2.926 0-4.813-1.88-4.813-4.798 0-2.844 1.921-4.881 4.594-4.881 2.735 0 4.608 1.688 4.608 4.156 0 1.682-.554 2.769-1.416 2.769-.492 0-.772-.28-.772-.76V5.206H8.923v.834h-.11c-.266-.595-.881-.964-1.6-.964-1.4 0-2.378 1.162-2.378 2.823 0 1.737.957 2.906 2.379 2.906.8 0 1.415-.39 1.709-1.087h.11c.081.67.703 1.148 1.503 1.148 1.572 0 2.57-1.415 2.57-3.643zm-7.177.704c0-1.197.54-1.907 1.456-1.907.93 0 1.524.738 1.524 1.907S8.308 9.84 7.371 9.84c-.895 0-1.442-.725-1.442-1.914z"
          ></path>
        </svg>
        <input
          type="text"
          class="input-field"
          placeholder="Email"
          autocomplete="off"
          value={email} onChange={(e) => setEmail(e.target.value)} 
        />
      </div>
      <div class="field">
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          height="16"
          width="16"
          xmlns="http://www.w3.org/2000/svg"
          class="input-icon">
          <path
            d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"
          ></path>
        </svg>
        <input 
                  type="password" 
                  className="input-field" 
                  placeholder="Password" 
                  id="password"  value={password} onChange={(e) => setPassword(e.target.value)} 
                />

                
                {/* <input 
                  type="checkbox" 
                  onClick={() => {
                    var x = document.getElementById("password");
                    if (x.type === "password") {
                      x.type = "text";
                    } else {
                      x.type = "password";
                    }
                  }}
                /> 
                Show Password */}
              </div>
      
      <div class="btn">
        <button type='submit'  class="button1">
          Submit
        </button>
        <button class="button3">Forgot Password</button>
      </div>
    </form>
  </div>
</div>

     </div>
    </>
  )
}

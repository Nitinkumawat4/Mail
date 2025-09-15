import React from 'react';
import { createRoot } from 'react-dom';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const toastConfig = {
  position: 'top-right', // Position of the toast
  autoClose: 3000, // Close after 3 seconds
  hideProgressBar: false, // Hide progress bar
  pauseOnHover: true, // Pause on hover
  draggable: true, // Allow draggable
  progress: undefined, // Progress bar undefined
  style: {
    // Example custom style
    background: '#333',
    color: '#fff',
    borderRadius: '8px',
  },
  // Custom className
  className: 'toast-custom bg-success',
};

const root = createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
     <ToastContainer {...toastConfig} />
    <App />
   
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

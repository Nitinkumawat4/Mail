import React from 'react'
import Navbar from './Navbar';

export default function AddUser() {
  return (
    <>
      <Navbar/>
           <div className="add-card">
            <h2>Add User</h2>
            <div className="form-group">
                <label htmlFor="name">Name:</label>
                <input type="text"  className="form-group-id" id="fullname" name="name" placeholder="Enter name" />
            </div>
            <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input type="email" id="email"  className="form-group-id" name="email" placeholder="Enter email" />
            </div>
            <button className="addbtn" type="button">Add User</button>
        </div>
    </>
  )
}

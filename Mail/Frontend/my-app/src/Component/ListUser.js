import React from 'react'
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';

export default function ListUser() {
    const location = useLocation()
  const newData = location.state ? location.state.newData : null;
  return (
    <>
      <Navbar/>
        <div className='centerrr'>
            <div className="hone">
                    <h1>List of Users</h1>
            </div>
          
        
          <table className='listtable'>
            <thead>
              <tr>
                <th scope="col">SNO</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">1</th>
                <th scope="col">Khushi</th>
                <th scope="col">khushi99694@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">2</th>
                <th scope="col">Yashi Srivastav</th>
                <th scope="col">Yashi123@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">3</th>
                <th scope="col">Riya</th>
                <th scope="col">riya123@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">4</th>
                <th scope="col">Shabnam Singh</th>
                <th scope="col">shabu123@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">5</th>
                <th scope="col">Sneha Modi</th>
                <th scope="col">snehm@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">6</th>
                <th scope="col">Eshita Bajaj</th>
                <th scope="col">Bajaj456@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">7</th>
                <th scope="col">Saksham Singh</th>
                <th scope="col">Singh456@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">8</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">9</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">10</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">11</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">12</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">13</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">14</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">15</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">16</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">17</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">18</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
              <tr>
                <th scope="col">19</th>
                <th scope="col">Ritwik Oberoi</th>
                <th scope="col">RitwikOberoi@gmail.com</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {newData ? (
                  <tr>
                  <td>{newData.count}</td>
                  <td>{newData.name}</td>
                  <td>{newData.email}</td>
                  <td>
                    <button type="button" className="btn btn-success mx-1">
                      Edit
                    </button>
                    <button type="button" className="btn btn-danger">
                      Delete
                    </button>
                  </td>
                </tr>
              ) :(
                <p></p>
              )}
            
            </tbody>
          </table>
        </div>
    </>
  )
}




// import React from 'react';
// import { useLocation } from 'react-router-dom';

// export default function ListUser() {
//   const location = useLocation();
//   const { users } = location.state || { users: [] }; 

//   return (
//     <>
//       <h3>List of Users</h3>
//       <ul>
//         {users.map((user, index) => (
//           <li key={index}>
//             <strong>Name:</strong> {user.name}, <strong>Email:</strong> {user.email}
//           </li>
//         ))}
//       </ul> 
//     </>
//   )
// }

import './App.css';
import Front from './Component/Front';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Register from './Component/Register';
import Login from './Component/Login';
import Cards from './Component/Cards';
import AddUser from './Component/AddUser';
import ListUser from './Component/ListUser';
import Mail from './Component/Mail';
import Compose from './Component/Compose';
import Drafts from './Component/Drafts';
import Trash from './Component/Trash';
import Inbox from './Component/Inbox';
import SentMail from './Component/SentMail';
import Starred from './Component/Starred';


function App() {
  return (
   <>
       <Router>
      <Routes>
        <Route path='/' element={<Front/>} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/cards' element={<Cards/>} />
        <Route path='/adduser' element={<AddUser/>} />
        <Route path='/listuser' element={<ListUser/>} />
        <Route path='/mail' element={<Mail/>} />
        <Route path='/compose' element={<Compose/>} />
        <Route path='/drafts' element={<Drafts/>} />
        <Route path='/trash' element={<Trash/>} />
        <Route path='/inbox' element={<Inbox/>} />
        <Route path='/sentmail' element={<SentMail/>} />
        <Route path='/starred' element={<Starred/>} />

      </Routes>
    </Router>
   </>
  );
}

export default App;

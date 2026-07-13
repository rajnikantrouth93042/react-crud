
import './App.css';
// Sahi spelling ke saath modal css
import React, { useState } from 'react'; //   Ab React ko pata chal gaya!
import 'react-responsive-modal/styles.css';
import { Modal } from 'react-responsive-modal'; 

// Sahi spelling ke saath icons import
import { PlusCircle, Edit, Trash2 } from 'react-feather';

function App() {
 
  const blankuser = {
    "name":"",
    "email":"",
    "role":"",
    "address":""
  }

   const addUser = () => {
    setUserdata([...userdata,user]);
    setUser(blankuser);
    onCloseModal();
  }

  const editUser = (index)=>{
    setAction('Edit');
    const selectedUser = userdata.find((x,i)=> i === index);
    setUser(selectedUser);
    setEditIndex(index);
    onOpenModal();

  }


  const updateUser = () => {
   const newUsers=userdata.map((x,i)=> {
  if(i === editIndex){
    x=user;
  }
  return x;
  });
  setUserdata(newUsers);
  setUser(blankuser);
  setEditIndex(null);
  onCloseModal();
}

const deleteUser = (index) => {
  const newUsers = userdata.filter((x,i)=> {return i !== index});
  setUserdata(newUsers);
}



  const [open, setOpen] = useState(false);
  const [user, setUser] = useState({blankuser});
  const [userdata, setUserdata] = useState([]);
  const [action,setAction] = useState('Add');
   const [editIndex, setEditIndex] = useState(null);

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => { setOpen(false);
    setAction('Add');
   };

  return (
    <div className="container">
      <div className="header">
        <h1>CRUD APP</h1>
      </div>
      <div className="functionality">
        <button className="btn" onClick={onOpenModal}>
          <PlusCircle size={16}></PlusCircle>
          <span>Add</span>
        </button>
      </div>
      <hr></hr>
      
       <p>{JSON.stringify(userdata)}</p>

      <table className= 'table'>
        <thead>
          <tr>
            <th>Name</th>
            <th>EMail</th>
            <th>Role</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {userdata.length > 0 && userdata.map((user, index) => (<tr>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.role}</td>
            <td>{user.address}</td>
            <td>
              <button className="btn btn-danger" onClick={() => editUser(index)}>
                <Edit size={16}></Edit>
                <spain>Edit</spain>
              </button>
               <button className="btn btn-danger" onClick={() => deleteUser(index)}>
                <Trash2 size={16}></Trash2>
                <spain>Delete</spain>
              </button>
            </td>
          </tr>
          ))}
         
        </tbody>
      </table>

      <Modal open={open} onClose={onCloseModal} center>
        <h2>{action}User</h2>
        <p>{JSON.stringify(user)}</p>
        <div className='form'>
        <label htmlFor="name">Name:</label>
        <input type="text" value={user.name} onChange={(e) => setUser({...user, name: e.target.value})} />
        <label htmlFor="email">Email:</label>
        <input type="email" value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} />
        <label htmlFor="role">Role:</label>
        <input type="text" value={user.role} onChange={(e) => setUser({...user, role: e.target.value})} />
        <label htmlFor="address">Address:</label>
        <textarea name="address" id="" cols="30" rows="5" value={user.address} onChange={(e) => setUser({...user, address: e.target.value})}></textarea>
        

         {action === 'Add' && <button className='btn' onClick={() => addUser()}>Submit</button>}
         {action === 'Edit' && <button className='btn' onClick={() => updateUser()}>Update</button>}
        </div>
      </Modal>
    </div>
  );
}

export default App;

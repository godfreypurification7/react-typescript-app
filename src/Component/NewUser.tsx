import React, { useState,ChangeEvent,MouseEvent } from 'react';

const NewUser = () => {
const [userName, setUserName] = useState("");
const handleUserNameChange=(e:ChangeEvent<HTMLInputElement>)=>{
    setUserName(e.target.value);
};
const handleClick=(e:MouseEvent<HTMLButtonElement>)=>{
    console.log(userName)
};
  return (
    <div>
        <h2>Create New User</h2>
        <input type="text" 
        placeholder='Enter User Name'
        value={userName} onChange={handleUserNameChange}/>
        <button onClick={handleClick}>Show Name</button>
    </div>
  )
}

export default NewUser;
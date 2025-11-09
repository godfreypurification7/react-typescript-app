import React, { ChangeEvent, FormEvent, useState } from 'react'

const NewUsers = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("")
    
    const handleNameChange=(e:ChangeEvent<HTMLInputElement>)=>{
        setName(e.target.value)

    };
    const handleEmailChange=(e:ChangeEvent<HTMLInputElement>)=>{
        setEmail(e.target.value)

    };
    const handleFormSubmit=(e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const newUser={name, email};
        console.log(newUser);

    };
  return (
    <div>
        <h2>Create User</h2>
        <form onSubmit={handleFormSubmit}>
            <div>
                <label htmlFor="name">
                    Name
                <input type="text" 
                id="name"
                value={name} onChange={handleNameChange}
                required/>
                </label>
            </div>
            <div>
                <label htmlFor="email">
                    Email
                <input type="text" 
                id="email"
                value={email} onChange={handleEmailChange}
                required/>
                </label>
            </div>
            <button type='submit'>Create User</button>
        </form>
    </div>
  )
}

export default NewUsers
import React, { useState } from 'react'

const FormValComp = () => {
    const [user,setUser] = useState({
        fname:"",
        lname:"",
        password:""
    })

    const inputChange=(event)=>{
        const {name,value} = event.target
        setUser({...user, [name]: value})
        
    }

    const checkData = (event)=>{
        event.preventDefault();
        if(user.fname===""){
            window.alert("first name is Required");
            return;
        }
   if(user.lname===""){
     window.alert("last name is Required");
     return;
   }
   if(!user.fname.match("[a-zA-Z]{2,15}")){
      window.alert("first name contain only character min-2 and max-15");
     return;
   }
   if(!user.lname.match("[a-zA-Z]{1,5}")){
      window.alert("last name contain only character min-1 and max-5");
     return;
   }
       if (user.password.length < 6) {
      alert("Password must be at least 6 characters")
      return
    }
   window.alert(JSON.stringify(user));
}
  return (
    <div>
        <h2>Form Validation</h2>
        <form onSubmit={checkData}>
            
            <input type='text' name='fname' onChange={inputChange} placeholder='enter first name'  value={user.fname}/><br/>
            <input type='text' name='lname' onChange={inputChange} placeholder='enter last name'  value={user.lname}/><br/>
            <input type='text' name='password' onChange={inputChange} placeholder='enter password'  value={user.password}/><br/>
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default FormValComp
import React from 'react';
import { useState } from 'react';

function Form() {
  const [data, setData] = useState("Initial data");
  return (
    <div className="App">
        <p>{data}</p> 
      <input type="text" placeholder="Enter your name"  name='username' id='1' />
     <img title="AI gernerated image" src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFuZHNjYXBlJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60" alt="AI generated landscape" />
     <button onClick={()=>
      setData("updated data")
     }>Click me</button>
     </div>
  );

}

export default Form;

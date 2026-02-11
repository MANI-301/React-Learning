import React, { useState } from 'react';

const UseStateComp = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Mani");
  const [course, setCourse] = useState(["react", "js", "css", "Math", "Python"]);

  const updatecount = () => {
    setCount(prev => prev + 1); 
  };

  return (
    <div>
      <p>this is usestate</p>
      <p>Count: {count}</p>
      
    
      <button type='button' onClick={updatecount}>CountInc</button>
    
      <button type='button' onClick={() => setCount(prev => prev - 1)}>CountDec</button>
      
      <button type='button' onClick={() => setCount(0)}>Reset</button>

      <p>Name: {name}</p>
      <button type='button' onClick={() => setName("Tiru")}>Change Name</button>

      <ul>
        {course.map((value, index) => (
          <li key={index}>{value}</li>
        ))}
      </ul>
    </div>
  );
};

export default UseStateComp;

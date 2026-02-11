import { useState } from 'react';
//import './App.css';
import ClassComp from './components/ClassComp'
import FunctionComp from './components/FunctionComp';
import StateComp from './components/StateComp';
import MethodEventComp from './components/MethodEventComp';
import CompInc from './components/CompInc';
// import MyimagesComp from './MyimagesComp'; 
//import ErroBoundaryComp from './components/ErroBoundaryComp';
import ClickCountComp from './components/ClassBased/clickCountComp';
import HoverCountComp from './components/ClassBased/HoverCountComp';
import CompLifeCycle from './components/ClassBased/CompLifeCycle';
// import ErroBoundaryComp from './components/ErroBoundaryComp';
import sum from './testing/Sum';




function App() {
  // let [first, setfirst] = useState(0)
  

  return (
    <div className="App">
      <div className='navbar'>
          <ClassComp u="mani" />
          <FunctionComp uname="tiru" id="3" />
          <StateComp />
          <MethodEventComp />

          

        <CompInc /> 

        {/* <MyimagesComp /> */}
        {/* <ErroBoundaryComp /> */}
       
        <ClickCountComp />
        <HoverCountComp /> 
        <CompLifeCycle newColor="Green" />
      
      </div>
     
    </div>
  );
}

export default App;




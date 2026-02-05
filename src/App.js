import logo from './logo.svg';
import './App.css';
import FunctionComp from './component/FunctionComp';
import Classcomponent from './component/Classcomponent';
import StateComponent from './component/StateComponent';
import ParentComp from './component/ParentComp';
import MyPureComponent from './component/MyPureComp';
import MyReactMenuComp from './component/MyReactMenuComp';
import ClickComponent from './component/ClickComponent';
import HocComp from './component/HocComp';
import HoverCounterComp from './component/HoverCounterComp';
function App() {
  return (
    
    
    <div className="App">
      <h1> Hi This is Mani Here </h1>
     {/* <FunctionComp name ="mani" role = "Software Engineer" ></FunctionComp>
      <Classcomponent id = "4852" sal = "3LPA"></Classcomponent>
    <StateComponent></StateComponent>  
    <MethodEventComp></MethodEventComp>
    <ParentComp name = "Mani"></ParentComp>
    <MyPureComponent/>
    <MyReactMenuComp/> */}
     <HocComp></HocComp>
     <ClickComponent></ClickComponent>
     <HoverCounterComp></HoverCounterComp>
     </div>
      
    
 
  );
}

export default App;

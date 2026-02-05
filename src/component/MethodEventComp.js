import { Component } from "react";


class MethodEventComp extends Component{
    constructor(){
        super()
        this.state={
            salary:1000
        }
    }

    updatesal =()=>{
        salary:2000
    }

    display = ()=>{
        window.alert("Welcome to react")
    }

    spread1 = (...obj) =>{
           window.alert(obj)
    }

    

    render(){
        return <div>
            <h1>This is Method Event Component</h1>
            <button onClick={this.display}>Display</button>
            <button onClick={()=>this.display()}>Display1</button>
            <button onClick={()=>this.spread1("mani","tiru")}>Spread</button>
         <h2 onMouseOver={()=>this.spread1("mani","tiru")}>Hovering</h2>
        </div>
    }
}
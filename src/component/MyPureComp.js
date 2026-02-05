import { Component } from "react";

class MyPureComponent extends Component{
    render(){
        console.log("pure Component");
        
        return <div>
            <h2>This Pure component</h2>
            <p>Hi this is {this.props.name}</p>
        </div>
        
    }
}

export default MyPureComponent;
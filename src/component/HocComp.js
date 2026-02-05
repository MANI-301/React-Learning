
import { Component } from 'react';

const HocComp = (WraperComponent) => {
    class Commancode extends Component {
        constructor(props){
            super(props)
            this.state = {
                count:0
            }
        }
        render(){
        return (<WraperComponent count={this.state.count} updateState={this.updateState}
        {...this.props} ></WraperComponent>
            
        )}
        updateState=()=>{
            this.setState((prevState)=>({count:prevState.count+1}))
        }
    }
    return Commancode;
   
}



export default HocComp

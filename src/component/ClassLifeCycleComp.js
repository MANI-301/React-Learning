import React, { Component } from 'react'

export class ClassLifeCycleComp extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         color:"red"
      }
    }
    // static getDerivedState =(props)={
    //     return {
        //   color:props.newcolor
    //     }
    // } 
    
  render() {
    return (
      <div>
        
      </div>
    )
  }
}

export default ClassLifeCycleComp

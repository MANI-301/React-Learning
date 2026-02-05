import React, { Component } from 'react'
import HocComp from './HocComp'

class HoverCounterComp extends Component {
  render() {
    return (
      <div>
        <h2>This is Hover Counter Component</h2>
        <p>Counter:<strong>{this.props.count}</strong></p>
        <h2 onMouseOver={()=>{
            this.props.updateState()
        }}>Hover Mouse to Increment</h2>
        
      </div>
    )
  }
}

export default HocComp(HoverCounterComp)

import React, { Component } from 'react'
import HocComp from './HocComp'

 class ClickComponent extends Component {
    
    render() {
    return (
      <div>
        <h2>This is LCick Counter Component</h2>
        <p>Counter:<strong>{this.props.count}</strong></p>
        <button type='button' onClick={()=>{
            this.props.update()
        }}></button>
      </div>
    )
  }
}

export default HocComp(ClickComponent)

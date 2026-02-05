import React from 'react'

const ParentComp = (props) => {
  return (
    <div>
       <h2>This Parent component</h2>
        <p>Hi this is {props.name}</p>
    </div>
  )
}

export default ParentComp

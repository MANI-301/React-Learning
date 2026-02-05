import React, { Component } from "react";
 class Classcomponent extends Component{
     render(){
           
         return(<div> 
            <h2>Class Component is created</h2>
            <p> Paragraph of Class component</p>
            <h3> ID is {this.props.id}</h3>
            <h3> Salary is {this.props.sal}</h3>

        </div>)
    }

 }

 export default Classcomponent;
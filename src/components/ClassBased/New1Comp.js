import { Component } from "react";

class New1Comp extends Component{
   constructor(){
        super();
        this.state={
            fname:"Mani",
            lname:"c",
            email: "mani@gmail.com",
            contact: "9361234567",
            city: "Chennai",
        }

    } 

    render(){
        return(
            <>
            <b>Class Component:</b> <br/>
                {`First Name: ${this.state.fname}`} <br/>
                {`Last Name: ${this.state.lname}`} <br/>
                {`Email: ${this.state.email}`} <br/>
                {`Contact: ${this.state.contact}`} <br/>
                {`City: ${this.state.city}`} <br/>
            </>
        )
}
}

export default New1Comp
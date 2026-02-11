import React, { Component } from 'react';

class RahulComp extends Component {

  render() {
    const { fname, lname, email, contact, city } = this.props;

    return (
      <div>
        <h2>Task:1  My Details</h2>
        <p><strong>First Name:</strong> {fname}</p>
        <p><strong>Last Name:</strong> {lname}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Contact:</strong> {contact}</p>
        <p><strong>City:</strong> {city}</p>
      </div>
    );
  }
}

export default RahulComp;

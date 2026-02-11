import React from 'react';


const FriendComp = ({ fname, lname, email, contact, city }) => {
  return (
    <div>
      <h3>Task:2  Friend Details</h3>
      <p><strong>First Name:</strong> {fname}</p>
      <p><strong>Last Name:</strong> {lname}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Contact:</strong> {contact}</p>
      <p><strong>City:</strong> {city}</p>
    </div>
  );
};

export default FriendComp;

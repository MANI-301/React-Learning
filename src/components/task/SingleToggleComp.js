import React, { useState } from 'react';
import samosa from '../../shared/images/samosa.png';
import bread from '../../shared/images/bread.jpg';

const SingleToggleImage = () => {
  const [isSamosa, setIsSamosa] = useState(true);

  return (
    <div style={{ textAlign: 'center', border: '1px solid #000', padding: '20px', width: '250px' }}>
      <h3>Task:4 Toggle Image</h3>
      <div style={{ border: '1px solid #ccc', height: '150px', marginBottom: '10px' }}>
        <img src={isSamosa ? samosa : bread} alt="toggle" style={{ width: '100%', height: '100%' }} />
      </div>
      <p>{isSamosa ? "Samosa" : "Bread"}</p>
      <button onClick={() => setIsSamosa(!isSamosa)}>Toggling</button>
    </div>
  );
};

export default SingleToggleImage;

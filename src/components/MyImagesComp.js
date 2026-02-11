import React, { useState } from 'react'; 
import samosa from '../shared/images/samosa.png';

const MyImagesComp = () => {
   
    const [showSamosa, setShowSamosa] = useState(true);

    const Change = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFuY2FrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60";

    return (
        <div>
            <h2>Image component</h2>
            
            
            <img 
                src={showSamosa ? samosa : Change} 
                alt={showSamosa ? 'Samosa' : 'Other Image'} 
                height='200px' 
                width='200px' 
                style={{ borderRadius: '10px', transition: '0.3s' }}
            /> 
            <br/>

            <button 
                onClick={() => setShowSamosa(!showSamosa)}
                style={{
                    marginTop: '10px',
                    padding: '8px 16px',
                    cursor: 'pointer',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px'
                }}
            >
                Show {showSamosa ? 'Other Image' : 'Samosa'}
            </button>
        </div>
    );
};

export default MyImagesComp;



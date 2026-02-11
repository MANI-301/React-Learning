import React, { useState } from 'react';

import samosa from '../../shared/images/samosa.png';
import dosa from '../../shared/images/dosa.png';
import idly from '../../shared/images/idly.jpg';
import jalebi from '../../shared/images/jalebi.jpg';

const MultiToggleComp = () => {
 
  const [currentImg, setCurrentImg] = useState(samosa);
  const [foodName, setFoodName] = useState("Samosa");

  const changeFood = (img, name) => {
    setCurrentImg(img);
    setFoodName(name);
  };

  return (
    <div style={{ textAlign: 'center', border: '2px solid #000', padding: '20px', width: '300px' }}>
      <h3>Task:5 Change Multiple Images</h3>
    
      <div style={{ border: '1px solid #ccc', height: '180px', width: '100%', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={currentImg} alt="Food Display" style={{ maxWidth: '100%', maxHeight: '100%' }} />
      </div>
      
    
      <p><strong>{foodName}</strong></p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <button type="button" onClick={() => changeFood(dosa, "Dosa")}>Dosa</button>
        <button type="button" onClick={() => changeFood(jalebi, "Jalebi")}>Jalebi</button>
        <button type="button" onClick={() => changeFood(idly, "Idly")}>Idly</button>
        <button type="button" onClick={() => changeFood(samosa, "Samosa")}>Samosa</button>
      </div>
    </div>
  );
};

export default MultiToggleComp;

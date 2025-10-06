import React, { useState } from 'react';
import { GoArrowLeft } from 'react-icons/go';
import ChatInput from './ChatInput';

function ToggleDiv() {
  const [showDiv1, setShowDiv1] = useState(true);

  const toggleDiv = () => {
    setShowDiv1(!showDiv1);
  };

  return (
    <div className="container">
      {showDiv1 ? (
        <div id="div1">
          <ChatInput/>
          <button className="toggle-btn" onClick={toggleDiv}>
          <GoArrowLeft className="sam" />
          </button>
        </div>
      ) : (
        <div id="div2">
          <h2>Div 2</h2>
          <p>This is the second div.</p>
          <button className="toggle-btn" onClick={toggleDiv}>
          <GoArrowLeft onClick={toggleDiv} className="sam" />
          </button>
        </div>
      )}
    </div>
  );
}

export default ToggleDiv;

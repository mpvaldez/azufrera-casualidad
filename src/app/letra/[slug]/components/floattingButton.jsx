"use client"

import { useState } from "react";

const FloatingButton = ({verAcordes, setVerAcordes}) => {
  
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth'
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div>
      <button
        onClick={handleClick}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 1000
        }}
        className="floatting"
        aria-label="Scroll to top"
      >
        <i className="bi-tools"></i>
      </button>
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '70px',
            right: '20px',
            zIndex: 1000,
            border: "1px solid white", 
            boxShadow: '0px 0px 10px rgba(0,0,0,0.1)',
            borderRadius: '5px',
            padding: '10px'
          }}
        >
          <ul>
            <li onClick={() => setVerAcordes(!verAcordes)}>Ver Acordes</li>
            <li onClick={() => scrollToBottom()}>Play</li>
            <li onClick={() => scrollToTop()}>Arriba</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default FloatingButton
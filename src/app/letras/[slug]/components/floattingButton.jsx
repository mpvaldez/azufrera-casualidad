"use client"

const FloatingButton = () => {
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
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
  );
};

export default FloatingButton
"use client";

export default function CloseButton() {
  return (
    <button
      className="close"
      onClick={() => (window.location.href = '/')}
      aria-label="Ir a la página principal"
      role="button"
    >
    </button>
  );
}

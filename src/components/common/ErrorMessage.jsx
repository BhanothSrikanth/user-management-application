import React from "react";

export default function ErrorMessage({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="error-message">
      <span>{message}</span>
      {onClose && <button onClick={onClose}>&times;</button>}
    </div>
  );
}

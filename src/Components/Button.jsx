import React from "react";
import "../CSS/Button.css";

function Button({ text, onClick, primary }) {
  return (
    <button
      className={primary ? "custom-button primary-button" : "custom-button"}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;
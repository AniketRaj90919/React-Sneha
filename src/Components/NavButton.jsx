import "../CSS/NavButton.css";

function NavButton({ text, active, onClick }) {
  return (
    <button
      type="button"
      className={active ? "nav-button active" : "nav-button"}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default NavButton;
import "../CSS/SignupButton.css";

function SignupButton({ text }) {
  return (
    <button type="submit" className="signup-button">
      {text}
    </button>
  );
}

export default SignupButton;
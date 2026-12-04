import "../CSS/SigninButton.css";

function SigninButton({ text }) {
  return (
    <button type="submit" className="signin-button">
      {text}
    </button>
  );
}

export default SigninButton;
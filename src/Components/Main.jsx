import { useNavigate } from "react-router-dom";
import Button from "./Button";
import Slider from "./Slider";
import "../CSS/Main.css";

function Main() {
  const navigate = useNavigate();

 
  const handleSignup = () => {
    navigate("/signup");
  };

  const handleSignin = () => {
    navigate("/signin");
  };

  return (
    <main className="main-section">
      <div className="main-container">
        <div className="main-text">
          <h1>
            Launch your Web Tech
            <br />
            practice site in minutes
          </h1>

          <p>
            A clean, modern starter template with Login, Signup,
            Dashboard, Profile and Logout pages using only HTML/CSS/
            JS and browser localStorage. Perfect for learning and
            practicing web development fundamentals.
          </p>

          <div className="main-buttons">
            <Button
              text="Sign Up"
              primary
              onClick={handleSignup}
            />

            <Button
              text="I already have an account"
              onClick={handleSignin}
            />
          </div>
        </div>

        <Slider />
      </div>
    </main>
  );
}

export default Main;
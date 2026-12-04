import { useNavigate } from "react-router-dom";
import Button from "./Button";
import "../CSS/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleAbout = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleServices = () => {
    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleTheme = () => {
    alert("Theme feature coming soon");
  };

  const handleLogin = () => {
    navigate("/signin");
  };

  const handleSignup = () => {
    navigate("/signup");
  };

  return (
    <header className="navbar">
      <nav>
        <h1>WebTech Practice</h1>

        <div className="nav-buttons">
          <Button text="About" onClick={handleAbout} />
          <Button text="Services" onClick={handleServices} />
          <Button text="Theme" onClick={handleTheme} />
          <Button text="Login" onClick={handleLogin} />
          <Button text="Sign Up" primary onClick={handleSignup} />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
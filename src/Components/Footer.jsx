import React from "react";
import Button from "./Button";
import "../CSS/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <p>
        © 2025 WebTech Practice. Built for learning and growth.
      </p>

      <div className="footer-buttons">
        <Button text="About" />
        <Button text="Services" />
        <Button text="Theme" />
        <Button text="Login" />
        <Button text="Sign Up" primary />
      </div>

    </footer>
  );
}

export default Footer;
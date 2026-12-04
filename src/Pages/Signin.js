import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../Components/Input";
import SigninButton from "../Components/SigninButton";
import "../CSS/Signin.css";

function Signin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSignin = (e) => {
    e.preventDefault();

    const newErrors = {};
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      newErrors.email = "Please enter Email.";
    } else if (!/^[A-Za-z0-9]{4,}$/.test(cleanEmail.split("@")[0])) {
      newErrors.email =
        "Email must have at least 4 characters before @.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!password) {
      newErrors.password = "Please enter Password.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    } else if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)) {
      newErrors.password =
        "Password must contain at least one letter and one number.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    let users = JSON.parse(localStorage.getItem("users") || "{}");

    if (Array.isArray(users)) {
      users = Object.fromEntries(
        users.map((user) => [user.email.toLowerCase(), user])
      );
    }

    if (!users[cleanEmail]) {
      setErrors({ email: "User not found. Please sign up first." });
      return;
    }

    if (users[cleanEmail].password !== password) {
      setErrors({ password: "Incorrect password." });
      return;
    }

    const currentUser = {
      email: cleanEmail,
      firstName: users[cleanEmail].firstName,
      lastName: users[cleanEmail].lastName
    };

    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    if (rememberMe) {
      localStorage.setItem("rememberEmail", cleanEmail);
    } else {
      localStorage.removeItem("rememberEmail");
    }

    alert("Login Successful!");
    navigate("/dashboard");
  };

  return (
    <div className="signin-page">
      <div className="signin-box">
        <h1>Welcome Back</h1>

        <p className="signin-subtitle">
          Sign in to continue to your dashboard
        </p>

        <form className="signin-form" onSubmit={handleSignin} noValidate>
          <Input
            label="Email Address:"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          <Input
            label="Password:"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />

          <p className="password-note">
            Password must be at least 8 characters long.
          </p>

          <div className="signin-options">
            <label>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me for 30 days
            </label>

            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <SigninButton text="Sign in" />

          <p className="create-account">
            New to WebTech Practice?
            <Link to="/signup"> Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signin;
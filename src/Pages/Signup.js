import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../Components/Input";
import SignupButton from "../Components/SignupButton";
import "../CSS/Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState({});

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    // First Name Validation
    if (!data.firstName.trim()) {
      newErrors.firstName = "Please enter your first name.";
    } else if (!/^[A-Za-z]+$/.test(data.firstName.trim())) {
      newErrors.firstName = "Only letters are allowed.";
    }

    // Last Name Validation
    if (!data.lastName.trim()) {
      newErrors.lastName = "Please enter your last name.";
    } else if (!/^[A-Za-z]+$/.test(data.lastName.trim())) {
      newErrors.lastName = "Only letters are allowed.";
    }

    // Email Validation
    const cleanEmail = data.email.trim().toLowerCase();
    const emailName = cleanEmail.split("@")[0];

    if (!cleanEmail) {
      newErrors.email = "Please enter your email address.";
    } else if (emailName.length < 4) {
      newErrors.email = "Email must contain at least 4 characters.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Password Validation
    if (!data.password) {
      newErrors.password = "Please enter your password.";
    } else if (data.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    } else if (
      !/[A-Za-z]/.test(data.password) ||
      !/[0-9]/.test(data.password)
    ) {
      newErrors.password = "Password must contain a letter and a number.";
    }

    // Confirm Password Validation
    if (!data.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (data.password !== data.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    // Terms Validation
    if (!terms) {
      newErrors.terms = "Please agree to the terms.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Get Existing Users
    let users = {};

    try {
      const savedUsers = JSON.parse(
        localStorage.getItem("users") || "{}"
      );

      if (Array.isArray(savedUsers)) {
        savedUsers.forEach((user) => {
          if (user.email) {
            users[user.email.trim().toLowerCase()] = user;
          }
        });
      } else if (
        savedUsers &&
        typeof savedUsers === "object"
      ) {
        Object.entries(savedUsers).forEach(([key, user]) => {
          const email = (user.email || key).trim().toLowerCase();
          users[email] = user;
        });
      }
    } catch {
      users = {};
    }

    // Save Account
    users[cleanEmail] = {
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: cleanEmail,
      password: data.password,
    };

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account Created Successfully!");
    navigate("/signin");
  };

  return (
    <div className="signup-page">
      <div className="signup-box">
        <h1>Create your account</h1>
        <p>Sign up to access the practice dashboard.</p>

        <form onSubmit={handleSubmit} noValidate>
          {/* Name Fields */}
          <div className="name-row">
            <Input
              label="First name:"
              type="text"
              name="firstName"
              placeholder="Enter your first name"
              value={data.firstName}
              onChange={handleChange}
              error={errors.firstName}
              required={true}
            />

            <Input
              label="Last Name:"
              type="text"
              name="lastName"
              placeholder="Enter your last name"
              value={data.lastName}
              onChange={handleChange}
              error={errors.lastName}
              required={true}
            />
          </div>

          {/* Email Field */}
          <Input
            label="Email Address:"
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={data.email}
            onChange={handleChange}
            error={errors.email}
            required={true}
          />

          {/* Password Fields */}
          <div className="name-row">
            <Input
              label="Password:"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={data.password}
              onChange={handleChange}
              error={errors.password}
              required={true}
            />

            <Input
              label="Confirm Password:"
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={data.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              required={true}
            />
          </div>

          <p className="password-note">
            Use at least 8 characters, with letter & number.
          </p>

          {/* Terms Checkbox */}
          <div className="terms-row">
            <input
              type="checkbox"
              checked={terms}
              onChange={(e) => {
                setTerms(e.target.checked);
                setErrors((prev) => ({
                  ...prev,
                  terms: "",
                }));
              }}
              required={true}
            />

            <label>Please agree to the terms</label>
          </div>

          {errors.terms && (
            <p className="terms-error">{errors.terms}</p>
          )}

          <SignupButton
            text="Create Account"
            type="submit"
          />

          <p className="signin-link">
            Already have an account?{" "}
            <Link to="/signin">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
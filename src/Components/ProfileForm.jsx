import { useEffect, useState } from "react";
import "../CSS/ProfileForm.css";

const emptyForm = {
  fullName: "",
  dob: "",
  email: "",
  phone: "",
  streetAddress: "",
  pinCode: "",
  city: "",
  country: "",
  github: "",
};

function ProfileForm() {
  const [formData, setFormData] = useState(emptyForm);
  const [savedData, setSavedData] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    let currentUser = {};
    let profile = {};

    try {
      currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "{}"
      );
      profile = JSON.parse(
        localStorage.getItem("profile") || "{}"
      );
    } catch {
      currentUser = {};
      profile = {};
    }

    const initialData = {
      fullName:
        profile.fullName ||
        `${currentUser.firstName || ""} ${currentUser.lastName || ""}`.trim(),
      dob: profile.dob || "",
      email: profile.email || currentUser.email || "",
      phone: profile.phone || "",
      streetAddress: profile.streetAddress || "",
      pinCode: profile.pinCode || "",
      city: profile.city || "",
      country: profile.country || "",
      github: profile.github || "",
    };

    setFormData(initialData);
    setSavedData(initialData);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
    setMessageType("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    localStorage.setItem("profile", JSON.stringify(formData));

    setSavedData(formData);
    setFormData(emptyForm);

    setMessage("Profile saved successfully!");
    setMessageType("success");
  };

  const handleCancel = () => {
    setFormData(savedData);

    setMessage("Changes cancelled successfully!");
    setMessageType("error");
  };

  return (
    <div className="profile-form">
      <h2>Profile Settings</h2>

      <form onSubmit={handleSave}>
        <h3>Personal Information</h3>

        <div className="form-grid">
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
        </div>

        <h3>Address Information</h3>

        <div className="form-grid">
          <div className="form-group full-width">
            <label>Street Address</label>
            <textarea
              name="streetAddress"
              placeholder="Enter your complete address"
              value={formData.streetAddress}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>PIN Code</label>
            <input
              type="text"
              name="pinCode"
              placeholder="PIN Code"
              value={formData.pinCode}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Country</label>
            <input
              type="text"
              name="country"
              placeholder="Country"
              value={formData.country}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>GitHub Profile</label>
            <input
              type="url"
              name="github"
              placeholder="GitHub Profile URL"
              value={formData.github}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="profile-form-buttons">

          {message && (
            <p className={`profile-message ${messageType}`}>
              {message}
            </p>
          )}

          <div className="profile-action-buttons">
            <button
              type="button"
              className="cancel-button"
              onClick={handleCancel}
            >
              Cancel Changes
            </button>

            <button
              type="submit"
              className="save-button"
            >
              Save Changes
            </button>
          </div>

        </div>
      </form>
    </div>
  );
}

export default ProfileForm;
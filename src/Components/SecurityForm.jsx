import { useState } from "react";
import "../CSS/SecurityForm.css";

function SecurityForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [lastUpdated, setLastUpdated] = useState("Never updated");

  // Clear fields
  const handleClear = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  // Update password
  const handleUpdate = (e) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill all password fields!");
      return;
    }

    if (newPassword.length < 6) {
      alert("New password must be at least 6 characters!");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New password and confirm password do not match!");
      return;
    }

    let currentUser = {};
    let usersData = [];

    try {
      currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "{}"
      );

      const savedUsers = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      // Make sure usersData is an array
      if (Array.isArray(savedUsers)) {
        usersData = savedUsers;
      } else if (
        savedUsers &&
        typeof savedUsers === "object"
      ) {
        usersData = Object.values(savedUsers);
      }
    } catch {
      alert("Unable to read account information!");
      return;
    }

    if (!currentUser.email) {
      alert("Please sign in again!");
      return;
    }

    const userIndex = usersData.findIndex(
      (user) => user && user.email === currentUser.email
    );

    const storedPassword =
      currentUser.password ||
      (userIndex !== -1
        ? usersData[userIndex].password
        : "");

    if (!storedPassword) {
      alert("Current password not found!");
      return;
    }

    if (currentPassword !== storedPassword) {
      alert("Current password is incorrect!");
      return;
    }

    // Update current user
    const updatedUser = {
      ...currentUser,
      password: newPassword,
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(updatedUser)
    );

    // Update registered user
    if (userIndex !== -1) {
      usersData[userIndex] = {
        ...usersData[userIndex],
        password: newPassword,
      };

      localStorage.setItem(
        "users",
        JSON.stringify(usersData)
      );
    }

    setLastUpdated(new Date().toLocaleDateString());

    alert("Password updated successfully!");

    handleClear();
  };

  return (
    <main className="security-content">
      <div className="security-box">
        <h2>Security Settings</h2>

        <h3 className="security-subtitle">
          Security Settings
        </h3>

        <p className="security-text">
          Keep your account secure by using a strong password
          and changing it regularly.
        </p>

        <form onSubmit={handleUpdate}>
          <div className="security-row">
            <div className="security-field">
              <label>Current Password</label>

              <input
                type="password"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) =>
                  setCurrentPassword(e.target.value)
                }
                required
              />
            </div>

            <div className="security-field">
              <label>New Password</label>

              <input
                type="password"
                placeholder="Minimum 6 characters"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
                required
              />
            </div>
          </div>

          <div className="security-field security-full">
            <label>Confirm New Password</label>

            <input
              type="password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              required
            />
          </div>

          <div className="security-buttons">
            <button
              type="button"
              onClick={handleClear}
            >
              Clear
            </button>

            <button type="submit">
              Update Password
            </button>
          </div>
        </form>

        <hr />

        <h3>Security Information</h3>

        <div className="security-info">
          <div className="security-info-card">
            <span>▣</span>
            <h4>Account Created</h4>
            <p>8/31/2025</p>
          </div>

          <div className="security-info-card">
            <span>▣</span>
            <h4>Last Updated</h4>
            <p>{lastUpdated}</p>
          </div>

          <div className="security-info-card">
            <span>▣</span>
            <h4>Session</h4>
            <p>Current browser session active</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default SecurityForm;
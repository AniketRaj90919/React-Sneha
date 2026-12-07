import { useEffect, useState } from "react";
import "../CSS/MainSection.css";

function MainSection({ children }) {
  const [userName, setUserName] = useState("Demo User");

  useEffect(() => {
    const loadUserData = () => {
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

      const name =
        profile.fullName ||
        `${currentUser.firstName || ""} ${currentUser.lastName || ""}`.trim();

      setUserName(name || "Demo User");
    };

    loadUserData();

    window.addEventListener("focus", loadUserData);

    return () => {
      window.removeEventListener("focus", loadUserData);
    };
  }, []);

  return (
    <main className="main-section-dashboard">
      <div className="overview-main-card">
        <div className="welcome-section">
          <h2>Welcome back, {userName}</h2>

          <p>
            Manage your profile settings and account preferences.
            Your data is securely stored in your browser's localStorage.
          </p>
        </div>

        {children}
      </div>
    </main>
  );
}

export default MainSection;
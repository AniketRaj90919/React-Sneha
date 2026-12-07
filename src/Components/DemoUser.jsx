import { useEffect, useState } from "react";
import "../CSS/DemoUser.css";

function DemoUser() {
  const [userName, setUserName] = useState("Demo User");
  const [userEmail, setUserEmail] = useState("demo@webtech.practice");
  const [initials, setInitials] = useState("DU");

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

      const finalName = name || "Demo User";

      const email =
        profile.email ||
        currentUser.email ||
        "demo@webtech.practice";

      const nameInitials = finalName
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join("");

      setUserName(finalName);
      setUserEmail(email);
      setInitials(nameInitials || "DU");
    };

    loadUserData();

    window.addEventListener("focus", loadUserData);

    return () => {
      window.removeEventListener("focus", loadUserData);
    };
  }, []);

  return (
    <div className="demo-user">
      <div className="user-circle">{initials}</div>

      <div className="user-info">
        <h4>{userName}</h4>
        <p>{userEmail}</p>
      </div>
    </div>
  );
}

export default DemoUser;
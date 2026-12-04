import { useNavigate, useLocation } from "react-router-dom";
import DemoUser from "./DemoUser";
import NavButton from "./NavButton";
import "../CSS/DashboardSidebar.css";

function DashboardSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <aside className="dashboard-sidebar">
      <DemoUser />

      <div className="sidebar-section">
        <h5>DASHBOARD</h5>

        <NavButton
          text="Overview"
          active={location.pathname === "/dashboard"}
          onClick={() => navigate("/dashboard")}
        />

        <NavButton
          text="Profile Settings"
          active={location.pathname === "/profile"}
          onClick={() => navigate("/profile")}
        />

        <NavButton
          text="Security"
          active={location.pathname === "/security"}
          onClick={() => navigate("/security")}
        />

        <NavButton
          text="Notification"
          active={location.pathname === "/notifications"}
          onClick={() => navigate("/notifications")}
        />
      </div>

      <div className="quick-section">
        <h5>QUICK ACTION</h5>

        <NavButton
          text="Help & Support"
          active={location.pathname === "/help-support"}
          onClick={() => navigate("/help-support")}
        />
      </div>

      <div className="account-section">
        <h5>ACCOUNT</h5>

        <NavButton
          text="Sign out"
          onClick={handleLogout}
        />
      </div>
    </aside>
  );
}

export default DashboardSidebar;
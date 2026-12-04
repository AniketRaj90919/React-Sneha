import { useNavigate } from "react-router-dom";
import "../CSS/QuickActionCard.css";

function QuickActionCard() {
  const navigate = useNavigate();

  return (
    <div className="quick-action-section">
      <h3>Quick Actions</h3>

      <div className="quick-action-cards">
        <div
          className="quick-action-card"
          onClick={() => navigate("/profile")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") navigate("/profile");
          }}
        >
          <h4>Edit Profile</h4>
          <p>Update your personal information</p>
        </div>

        <div
          className="quick-action-card"
          onClick={() => navigate("/security")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") navigate("/security");
          }}
        >
          <h4>Change Password</h4>
          <p>Update your account security</p>
        </div>
      </div>
    </div>
  );
}

export default QuickActionCard;
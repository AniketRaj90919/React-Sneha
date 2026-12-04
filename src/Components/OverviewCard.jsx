import "../CSS/OverviewCard.css";

function OverviewCard() {
  return (
    <div className="overview-cards">
      <div className="overview-card">
        <h3>Theme</h3>
        <p>
          Dark/Light mode persisted
          <br />
          across all pages.
        </p>
        <div className="card-line"></div>
      </div>

      <div className="overview-card">
        <h3>Authentication</h3>
        <p>
          Secure session stored in
          <br />
          browser storage.
        </p>
        <div className="card-line"></div>
      </div>

      <div className="overview-card">
        <h3>Profile</h3>
        <p>
          20% profile completed (1/5
          <br />
          fields).
        </p>
        <div className="card-line"></div>
      </div>

      <div className="overview-card">
        <h3>Security</h3>
        <p>
          Password protection and
          <br />
          account security.
        </p>
        <div className="card-line"></div>
      </div>
    </div>
  );
}

export default OverviewCard;
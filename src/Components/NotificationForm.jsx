import "../CSS/Notification.css";

function NotificationForm() {
  return (
    <main className="notification-content">
      <div className="notification-box">

        <h2>Notifications</h2>

        <h3 className="notification-subtitle">
          <i className="fa-solid fa-bell notification-title-icon"></i>
          <span>Notification Preferences</span>
        </h3>

        <p className="notification-text">
          Manage how and when you receive notifications about your account activity.
        </p>

        <div className="notification-row">

          <div className="notification-card">
            <i className="fa-regular fa-envelope notification-icon"></i>

            <h4>Email Notifications</h4>

            <p>Receive important updates via email</p>

            <label className="notification-check">
              <input type="checkbox" defaultChecked />
              <span>Enable email notifications</span>
            </label>
          </div>

          <div className="notification-card">
            <i className="fa-solid fa-lock notification-icon"></i>

            <h4>Security Alerts</h4>

            <p>Get notified about security changes</p>

            <label className="notification-check">
              <input type="checkbox" defaultChecked />
              <span>Enable security alerts</span>
            </label>
          </div>

        </div>

        <hr className="notification-divider" />

        <h3 className="recent-title">
          <i className="fa-regular fa-rectangle-list notification-title-icon"></i>
          <span>Recent Activity</span>
        </h3>

        <div className="recent-activity">
          <i className="fa-regular fa-square-check notification-icon"></i>

          <h4>Profile Updated</h4>

          <p>
            Your profile information was successfully updated
          </p>

          <small>Today</small>
        </div>

      </div>
    </main>
  );
}

export default NotificationForm;
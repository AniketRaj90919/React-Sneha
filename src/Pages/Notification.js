import Header from "../Components/DashboardHeader";
import Sidebar from "../Components/DashboardSidebar";
import NotificationForm from "../Components/NotificationForm";
import "../CSS/Notification.css";

function Notification() {
  return (
    <div className="notification-page">
      <Sidebar />

      <div className="notification-dashboard">
        <Header />
        <div className="notification-workspace">
          <NotificationForm />
        </div>
      </div>
    </div>
  );
}

export default Notification;
import DashboardHeader from "../Components/DashboardHeader";
import DashboardSidebar from "../Components/DashboardSidebar";
import SecurityForm from "../Components/SecurityForm";

import "../CSS/SecurityForm.css";

function Security() {
  return (
    <div className="security-page">
      <DashboardSidebar />

      <div className="security-dashboard">
        <DashboardHeader />

        <div className="security-workspace">
          <SecurityForm />
        </div>
      </div>
    </div>
  );
}

export default Security;
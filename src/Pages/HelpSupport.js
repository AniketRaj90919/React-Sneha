import DashboardHeader from "../Components/DashboardHeader";
import DashboardSidebar from "../Components/DashboardSidebar";
import HelpSupportForm from "../Components/HelpSupportForm";
import "../CSS/HelpSupport.css";

function HelpSupport() {
  return (
    <div className="help-dashboard">
      <DashboardSidebar />

      <div className="help-main">
        <DashboardHeader />
        <HelpSupportForm />
      </div>
    </div>
  );
}

export default HelpSupport;
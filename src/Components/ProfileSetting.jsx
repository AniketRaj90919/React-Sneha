import DashboardSidebar from "../Components/DashboardSidebar";
import DashboardHeader from "../Components/DashboardHeader";
import MainSection from "../Components/MainSection";
import ProfileForm from "../Components/ProfileForm";

import "../CSS/ProfileSettings.css";

function ProfileSettings() {
  return (
    <div className="dashboard-layout">
      <DashboardSidebar />

      <div className="dashboard-main">
        <DashboardHeader />

        <MainSection>
          <div className="profile-settings-container">
            <ProfileForm />
          </div>
        </MainSection>
      </div>
    </div>
  );
}

export default ProfileSettings;
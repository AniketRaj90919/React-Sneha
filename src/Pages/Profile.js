import DashboardSidebar from "../Components/DashboardSidebar";
import DashboardHeader from "../Components/DashboardHeader";
import ProfileForm from "../Components/ProfileForm";
import "../CSS/Profile.css";

function Profile() {
  return (
    <div className="dashboard-layout">
      <DashboardSidebar />

      <div className="dashboard-main">
        <DashboardHeader />

        <main className="profile-main">
          <ProfileForm />
        </main>
      </div>
    </div>
  );
}

export default Profile;
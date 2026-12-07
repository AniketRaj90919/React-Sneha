import DashboardSidebar from "../Components/DashboardSidebar";
import DashboardHeader from "../Components/DashboardHeader";
import MainSection from "../Components/MainSection";
import OverviewCard from "../Components/OverviewCard";
import QuickActionCard from "../Components/QuickActionCard";

import "../CSS/Overview.css";

function Overview() {
  return (
    <div className="overview-page">
      <DashboardSidebar />

      <div className="dashboard-content">
        <DashboardHeader />

        <MainSection>
          <OverviewCard />
          <QuickActionCard />
        </MainSection>
      </div>
    </div>
  );
}

export default Overview;
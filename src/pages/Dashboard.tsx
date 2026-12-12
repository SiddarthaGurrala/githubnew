
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCards from "../components/StatsCards";
import UrlShortener from "../components/UrlShortener";
import RecentLinks from "../components/RecentLinks";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Navbar />

        <main className="dashboard-content">
          <div className="welcome-section">
            <h1>Welcome back!</h1>
            <p>Manage and shorten your links in one place.</p>
          </div>

          <StatsCards />

          <UrlShortener />

          <RecentLinks />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;

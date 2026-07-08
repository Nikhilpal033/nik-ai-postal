import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { getDashboardStats } from "../services/dashboardService";
//import RecentParcelsTable from "../components/dashboard/RecentParcelsTable";
import { getRecentParcels } from "../services/dashboardService";
//import StatusChart from "../components/dashboard/StatusChart";
import DashboardHeader from "../components/dashboard/DashboardHeader";
//import AIInsights from "../components/dashboard/AIInsights";
import AIChat from "../components/dashboard/AIChat";
import StatsGrid from "../components/dashboard/StatsGrid";
function Dashboard() {
  const { token, role } = useAuth();

  const [stats, setStats] = useState(null);
  const [recentParcels, setRecentParcels] = useState([]);

  useEffect(() => {
    if (role !== "ADMIN") return;

 const loadDashboard = async () => {
  try {
    const statsResponse = await getDashboardStats(token);
    setStats(statsResponse.data);

    const recentResponse = await getRecentParcels(token);

console.log("Recent parcels:", recentResponse);

setRecentParcels(recentResponse.data);
  } catch (err) {
    console.error("Dashboard Error:", err);
  }
};

    loadDashboard();
  }, [token, role]);

 return (
  <DashboardLayout>

    <DashboardHeader />

    {role === "ADMIN" && stats && (
      <div className="mt-8">

        <StatsGrid stats={stats} />

        
        

      </div>
      
    )}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

   

    <AIChat />

</div>
    {role === "CUSTOMER" && (
      <div className="mt-8 bg-white shadow rounded-xl p-6">
        <h2 className="text-2xl font-semibold">
          Welcome!
        </h2>

        <p className="mt-3 text-gray-600">
          Use the sidebar to book parcels, track shipments,
          and view your parcel history.
        </p>
      </div>
    )}

  </DashboardLayout>
);
}

export default Dashboard;
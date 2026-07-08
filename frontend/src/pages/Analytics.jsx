import DashboardLayout from "../layouts/DashboardLayout";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

import { getDashboardStats, getRecentParcels } from "../services/dashboardService";

import RecentParcelsTable from "../components/dashboard/RecentParcelsTable";
import StatusChart from "../components/dashboard/StatusChart";
import AIInsights from "../components/dashboard/AIInsights";

function Analytics() { 
    const { token } = useAuth();

const [stats, setStats] = useState(null);
const [recentParcels, setRecentParcels] = useState([]);
useEffect(() => {

  const loadAnalytics = async () => {

    try {

      const statsResponse =
        await getDashboardStats(token);
        setStats(statsResponse.data);

      setStats(statsResponse.data);

      const recentResponse =
        await getRecentParcels(token);

      setRecentParcels(recentResponse.data);

    } catch (err) {
      console.error(err);
    }

  };

  loadAnalytics();

}, [token]);
console.log("Stats:", stats);
  return (
  <DashboardLayout>

    <h1 className="text-3xl font-bold">
      Analytics
    </h1>

    <p className="mt-2 text-gray-600">
      Operational insights and AI analysis.
    </p>

    <div className="mt-8">
      <RecentParcelsTable
        parcels={recentParcels}
      />
    </div>
{stats && (
  <div className="mt-8">
    <StatusChart stats={stats} />
  </div>
)}
<div className="mt-8">
    <AIInsights />
</div>
  </DashboardLayout>
);
}

export default Analytics;
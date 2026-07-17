import { useAuth } from "../../context/AuthContext";

function DashboardHeader() {
  const { role } = useAuth();

  const roleDisplay = {
  ADMIN: "Admin",
  CUSTOMER: "Assistant",
};

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-xl shadow-lg p-8 mb-8">

      <div className="flex justify-between items-start">

        <div>

          <h1 className="text-4xl font-bold">
            📮 Nik AI Postal
          </h1>

          <p className="mt-2 text-blue-100">
            Postal Management Dashboard
          </p>

          <p className="mt-6 text-xl">
            Welcome back 👋
          </p>

          <p className="text-blue-100">
            {today}
          </p>

        </div>

        <div className="bg-white text-blue-700 px-5 py-3 rounded-xl font-bold shadow">

        {roleDisplay[role] || role}

        </div>

      </div>

    </div>
  );
}

export default DashboardHeader;
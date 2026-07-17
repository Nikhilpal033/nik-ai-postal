import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const location = useLocation();
  const { role } = useAuth();

  const roleDisplay = {
  ADMIN: "Admin",
  CUSTOMER: "Assistant",
};

  const menu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Book Parcel", path: "/book" },
    { name: "My Parcels", path: "/parcels" },
    { name: "Track Parcel", path: "/track" },
  ];

  // Admin-only menu
  if (role === "ADMIN") {
    menu.push({
      name: "Analytics",
      path: "/analytics",
    });
  }

  return (
    <aside className="w-64 bg-blue-700 text-white min-h-screen">

      <div className="text-2xl font-bold p-6 border-b border-blue-600">
        📮 Nik AI Postal
      </div>

      {/* Logged-in Role */}
      <div className="px-6 py-3 border-b border-blue-600">
        <p className="text-sm text-blue-200">
          Logged in as
        </p>

     <p className="font-semibold">
  {roleDisplay[role] || role}
</p>
      </div>

      <nav className="p-4">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-4 py-3 rounded-lg mb-2 transition ${
              location.pathname === item.path
                ? "bg-white text-blue-700"
                : "hover:bg-blue-600"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>

    </aside>
  );
}

export default Sidebar;
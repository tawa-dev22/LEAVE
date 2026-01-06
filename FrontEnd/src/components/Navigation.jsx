import { Link, useLocation, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

const Navigation = ({ userRole = "employee" }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useUser();

  const handleSignOut = () => {
    logout();
    navigate("/signin");
  };

  const employeeLinks = [
    { path: "/leave-application", label: "Apply for Leave", icon: "📝" },
    { path: "/leave-status", label: "Leave Status", icon: "📊" },
  ];

  const supervisorLinks = [
    { path: "/approval-interface", label: "Approval Interface", icon: "✅" },
    { path: "/leave-status", label: "My Leave Status", icon: "📊" },
  ];

  const adminLinks = [
    { path: "/admin/dashboard", label: "Dashboard", icon: "🏠" },
    { path: "/admin/users", label: "User Management", icon: "👥" },
    { path: "/admin/leave-types", label: "Leave Types", icon: "📋" },
    { path: "/admin/leave-records", label: "Leave Records", icon: "📊" },
    { path: "/admin/settings", label: "Settings", icon: "⚙️" },
  ];

  const getLinks = () => {
    switch (userRole.toLowerCase()) {
      case "admin":
        return adminLinks;
      case "supervisor":
        return supervisorLinks;
      default:
        return employeeLinks;
    }
  };

  const links = getLinks();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-BLUE shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex space-x-4 sm:space-x-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-md text-sm sm:text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? "bg-DARKGRAY text-WHITE"
                    : "text-WHITE hover:bg-blue-700"
                }`}
              >
                <span>{link.icon}</span>
                <span className="hidden sm:inline">{link.label}</span>
                <span className="sm:hidden">{link.icon}</span>
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {user && (
              <span className="text-WHITE text-xs sm:text-sm hidden sm:inline">
                {user.name} ({user.role})
              </span>
            )}
            <button
              onClick={handleSignOut}
              className="text-WHITE hover:text-gray-200 text-sm sm:text-base"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

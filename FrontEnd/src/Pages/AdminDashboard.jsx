import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";

const AdminDashboard = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== "Admin") {
      navigate("/signin");
    }
  }, [user, navigate]);

  if (!user || user.role !== "Admin") {
    return null;
  }

  const stats = {
    totalUsers: 150,
    activeUsers: 142,
    pendingRequests: 23,
    approvedThisMonth: 45,
    rejectedThisMonth: 5,
  };

  const quickActions = [
    { name: "User Management", path: "/admin/users", icon: "👥" },
    { name: "Leave Type Management", path: "/admin/leave-types", icon: "📋" },
    { name: "Leave Records", path: "/admin/leave-records", icon: "📊" },
    { name: "System Settings", path: "/admin/settings", icon: "⚙️" },
  ];

  return (
    <div className="min-h-screen bg-BLUE">
      <Navigation userRole={user.role} />
      <div className="py-6 sm:py-8 md:py-10 px-4 sm:px-6">
        <div className="flex items-center justify-center mb-4 sm:mb-6">
          <Header />
        </div>

        <div className="bg-WHITE mt-4 sm:mt-6 rounded-lg shadow-lg w-full max-w-[95%] md:max-w-[90%] lg:max-w-[1200px] p-4 sm:p-6 md:p-8 mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-DARKGRAY mb-6 sm:mb-8">
          Admin / HR Management Dashboard
        </h2>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-600 mb-2">Total Users</p>
            <p className="text-2xl sm:text-3xl font-bold text-BLUE">{stats.totalUsers}</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-600 mb-2">Active Users</p>
            <p className="text-2xl sm:text-3xl font-bold text-green-600">{stats.activeUsers}</p>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-600 mb-2">Pending Requests</p>
            <p className="text-2xl sm:text-3xl font-bold text-yellow-600">{stats.pendingRequests}</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-600 mb-2">Approved (Month)</p>
            <p className="text-2xl sm:text-3xl font-bold text-purple-600">{stats.approvedThisMonth}</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-600 mb-2">Rejected (Month)</p>
            <p className="text-2xl sm:text-3xl font-bold text-red-600">{stats.rejectedThisMonth}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-DARKGRAY mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.path}
                to={action.path}
                className="bg-WHITE border-2 border-BLUE rounded-lg p-6 hover:bg-blue-50 transition-colors text-center"
              >
                <div className="text-4xl mb-3">{action.icon}</div>
                <p className="text-base sm:text-lg font-semibold text-DARKGRAY">{action.name}</p>
              </Link>
            ))}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import Buttons from "../components/Buttons";
import { useUser } from "../context/UserContext";

const LeaveStatusDashboard = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [selectedRequest, setSelectedRequest] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/signin");
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  // Mock data - in real app, this would come from API
  const leaveSummary = {
    totalEntitlement: 30,
    leaveTaken: 12,
    remainingBalance: 18,
  };

  const leaveHistory = [
    {
      id: 1,
      leaveType: "Annual Leave",
      startDate: "2024-01-15",
      endDate: "2024-01-20",
      numberOfDays: 6,
      status: "Approved",
      supervisorRemarks: "Approved. Enjoy your leave!",
      submissionDate: "2024-01-10",
    },
    {
      id: 2,
      leaveType: "Sick Leave",
      startDate: "2024-02-05",
      endDate: "2024-02-07",
      numberOfDays: 3,
      status: "Pending",
      supervisorRemarks: "",
      submissionDate: "2024-02-01",
    },
    {
      id: 3,
      leaveType: "Casual Leave",
      startDate: "2024-01-25",
      endDate: "2024-01-25",
      numberOfDays: 1,
      status: "Rejected",
      supervisorRemarks: "Rejected due to insufficient notice period.",
      submissionDate: "2024-01-24",
    },
    {
      id: 4,
      leaveType: "Annual Leave",
      startDate: "2024-03-10",
      endDate: "2024-03-15",
      numberOfDays: 6,
      status: "Pending",
      supervisorRemarks: "",
      submissionDate: "2024-02-28",
    },
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "approved":
        return "bg-green-100 text-green-800 border-green-300";
      case "rejected":
        return "bg-red-100 text-red-800 border-red-300";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const handleCancelRequest = (id) => {
    if (window.confirm("Are you sure you want to cancel this leave request?")) {
      // In real app, this would make an API call
      console.log("Canceling request:", id);
      alert("Leave request canceled successfully!");
    }
  };

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
  };

  return (
    <div className="min-h-screen bg-BLUE">
      <Navigation userRole={user.role} />
      <div className="py-6 sm:py-8 md:py-10 px-4 sm:px-6">
        <div className="flex items-center justify-center mb-4 sm:mb-6">
          <Header />
        </div>

        <div className="bg-WHITE mt-4 sm:mt-6 rounded-lg shadow-lg w-full max-w-[95%] md:max-w-[90%] lg:max-w-[1200px] p-4 sm:p-6 md:p-8 mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-DARKGRAY mb-6 sm:mb-8">
          Leave Status Dashboard
        </h2>

        {/* Leave Summary Section */}
        <div className="mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-DARKGRAY mb-4">
            Leave Summary
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6">
              <p className="text-xs sm:text-sm text-gray-600 mb-2">Total Annual Leave Entitlement</p>
              <p className="text-2xl sm:text-3xl font-bold text-BLUE">{leaveSummary.totalEntitlement} days</p>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 sm:p-6">
              <p className="text-xs sm:text-sm text-gray-600 mb-2">Leave Taken</p>
              <p className="text-2xl sm:text-3xl font-bold text-orange-600">{leaveSummary.leaveTaken} days</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 sm:p-6">
              <p className="text-xs sm:text-sm text-gray-600 mb-2">Remaining Leave Balance</p>
              <p className="text-2xl sm:text-3xl font-bold text-green-600">{leaveSummary.remainingBalance} days</p>
            </div>
          </div>
        </div>

        {/* Leave Request History */}
        <div className="mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-DARKGRAY mb-4">
            Leave Request History
          </h3>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Leave Type</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Start Date</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">End Date</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Number of Days</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Status</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Supervisor Remarks</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveHistory.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-3 text-sm">{request.leaveType}</td>
                    <td className="border border-gray-300 p-3 text-sm">{formatDate(request.startDate)}</td>
                    <td className="border border-gray-300 p-3 text-sm">{formatDate(request.endDate)}</td>
                    <td className="border border-gray-300 p-3 text-sm">{request.numberOfDays}</td>
                    <td className="border border-gray-300 p-3">
                      <span className={`px-2 py-1 rounded text-xs font-semibold border ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                    </td>
                    <td className="border border-gray-300 p-3 text-sm text-gray-600">
                      {request.supervisorRemarks || "—"}
                    </td>
                    <td className="border border-gray-300 p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleViewDetails(request)}
                          className="text-xs sm:text-sm text-BLUE hover:underline"
                        >
                          View
                        </button>
                        {request.status === "Pending" && (
                          <button
                            onClick={() => handleCancelRequest(request.id)}
                            className="text-xs sm:text-sm text-red-600 hover:underline"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {leaveHistory.map((request) => (
              <div
                key={request.id}
                className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold text-DARKGRAY text-sm sm:text-base">{request.leaveType}</p>
                    <p className="text-xs text-gray-600 mt-1">
                      {formatDate(request.startDate)} - {formatDate(request.endDate)}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-semibold border ${getStatusColor(request.status)}`}>
                    {request.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3 text-xs sm:text-sm">
                  <div>
                    <span className="text-gray-600">Days: </span>
                    <span className="font-medium">{request.numberOfDays}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Submitted: </span>
                    <span className="font-medium">{formatDate(request.submissionDate)}</span>
                  </div>
                </div>
                {request.supervisorRemarks && (
                  <div className="mb-3">
                    <p className="text-xs text-gray-600 mb-1">Remarks:</p>
                    <p className="text-xs sm:text-sm text-DARKGRAY">{request.supervisorRemarks}</p>
                  </div>
                )}
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => handleViewDetails(request)}
                    className="text-xs sm:text-sm text-BLUE hover:underline"
                  >
                    View Details
                  </button>
                  {request.status === "Pending" && (
                    <button
                      onClick={() => handleCancelRequest(request.id)}
                      className="text-xs sm:text-sm text-red-600 hover:underline ml-4"
                    >
                      Cancel Request
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Request Details Modal */}
        {selectedRequest && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-WHITE rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl sm:text-2xl font-semibold text-DARKGRAY">Request Details</h3>
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Leave Type</p>
                  <p className="text-base font-medium">{selectedRequest.leaveType}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Start Date</p>
                    <p className="text-base font-medium">{formatDate(selectedRequest.startDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">End Date</p>
                    <p className="text-base font-medium">{formatDate(selectedRequest.endDate)}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Number of Days</p>
                  <p className="text-base font-medium">{selectedRequest.numberOfDays}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Status</p>
                  <span className={`px-3 py-1 rounded text-sm font-semibold border ${getStatusColor(selectedRequest.status)}`}>
                    {selectedRequest.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Supervisor Remarks</p>
                  <p className="text-base">{selectedRequest.supervisorRemarks || "No remarks available"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Submission Date</p>
                  <p className="text-base">{formatDate(selectedRequest.submissionDate)}</p>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="px-4 py-2 bg-BLUE text-WHITE rounded-lg hover:bg-DARKGRAY transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default LeaveStatusDashboard;

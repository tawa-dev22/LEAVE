import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import Buttons from "../components/Buttons";
import TextArea from "../components/TextAreaInput";
import { useUser } from "../context/UserContext";

const ApprovalInterface = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [remarks, setRemarks] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/signin");
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  // Mock data - in real app, this would come from API
  const pendingRequests = [
    {
      id: 1,
      employeeName: "John Doe",
      employeeID: "EC12345",
      department: "Finance",
      leaveType: "Annual Leave",
      startDate: "2024-03-10",
      endDate: "2024-03-15",
      numberOfDays: 6,
      submissionDate: "2024-02-28",
      reason: "Family vacation planned for March. Need time to spend with family.",
      leaveBalance: 18,
      attachment: null,
    },
    {
      id: 2,
      employeeName: "Jane Smith",
      employeeID: "EC12346",
      department: "HR",
      leaveType: "Sick Leave",
      startDate: "2024-03-05",
      endDate: "2024-03-07",
      numberOfDays: 3,
      submissionDate: "2024-03-01",
      reason: "Medical appointment and recovery period required.",
      leaveBalance: 15,
      attachment: "medical_note.pdf",
    },
    {
      id: 3,
      employeeName: "Michael Johnson",
      employeeID: "EC12347",
      department: "IT",
      leaveType: "Casual Leave",
      startDate: "2024-03-20",
      endDate: "2024-03-20",
      numberOfDays: 1,
      submissionDate: "2024-03-15",
      reason: "Personal matter to attend to.",
      leaveBalance: 25,
      attachment: null,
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

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setRemarks("");
  };

  const handleApprove = async () => {
    if (!selectedRequest) return;

    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      alert(`Leave request approved! Notification sent to ${selectedRequest.employeeName}.`);
      setSelectedRequest(null);
      setRemarks("");
      // In real app, update the pending requests list
    }, 1000);
  };

  const handleReject = async () => {
    if (!selectedRequest) return;

    if (!remarks.trim()) {
      alert("Please provide remarks for rejection.");
      return;
    }

    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      alert(`Leave request rejected. Notification sent to ${selectedRequest.employeeName}.`);
      setSelectedRequest(null);
      setRemarks("");
      // In real app, update the pending requests list
    }, 1000);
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
          Leave Approval Interface
        </h2>

        {/* Pending Requests List */}
        <div className="mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-DARKGRAY mb-4">
            Pending Requests ({pendingRequests.length})
          </h3>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Employee Name</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Department</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Leave Type</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Leave Period</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Number of Days</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Submission Date</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingRequests.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-3 text-sm">{request.employeeName}</td>
                    <td className="border border-gray-300 p-3 text-sm">{request.department}</td>
                    <td className="border border-gray-300 p-3 text-sm">{request.leaveType}</td>
                    <td className="border border-gray-300 p-3 text-sm">
                      {formatDate(request.startDate)} - {formatDate(request.endDate)}
                    </td>
                    <td className="border border-gray-300 p-3 text-sm">{request.numberOfDays}</td>
                    <td className="border border-gray-300 p-3 text-sm">{formatDate(request.submissionDate)}</td>
                    <td className="border border-gray-300 p-3">
                      <button
                        onClick={() => handleViewDetails(request)}
                        className="text-sm text-BLUE hover:underline"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {pendingRequests.map((request) => (
              <div
                key={request.id}
                className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm"
              >
                <div className="mb-3">
                  <p className="font-semibold text-DARKGRAY text-base">{request.employeeName}</p>
                  <p className="text-xs text-gray-600">{request.department} • {request.employeeID}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3 text-xs sm:text-sm">
                  <div>
                    <span className="text-gray-600">Leave Type: </span>
                    <span className="font-medium">{request.leaveType}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Days: </span>
                    <span className="font-medium">{request.numberOfDays}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-600">Period: </span>
                    <span className="font-medium">
                      {formatDate(request.startDate)} - {formatDate(request.endDate)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleViewDetails(request)}
                  className="w-full text-sm text-BLUE hover:underline py-2"
                >
                  Review Request
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Request Details Modal */}
        {selectedRequest && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-WHITE rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl sm:text-2xl font-semibold text-DARKGRAY">Request Details</h3>
                <button
                  onClick={() => {
                    setSelectedRequest(null);
                    setRemarks("");
                  }}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4 mb-6">
                {/* Employee Details */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h4 className="font-semibold text-DARKGRAY mb-3">Employee Information</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600 mb-1">Name</p>
                      <p className="font-medium">{selectedRequest.employeeName}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Employee ID</p>
                      <p className="font-medium">{selectedRequest.employeeID}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Department</p>
                      <p className="font-medium">{selectedRequest.department}</p>
                    </div>
                  </div>
                </div>

                {/* Leave Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Leave Type</p>
                    <p className="text-base font-medium">{selectedRequest.leaveType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Number of Days</p>
                    <p className="text-base font-medium">{selectedRequest.numberOfDays}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Start Date</p>
                    <p className="text-base font-medium">{formatDate(selectedRequest.startDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">End Date</p>
                    <p className="text-base font-medium">{formatDate(selectedRequest.endDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Leave Balance at Request</p>
                    <p className="text-base font-medium">{selectedRequest.leaveBalance} days</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Submission Date</p>
                    <p className="text-base font-medium">{formatDate(selectedRequest.submissionDate)}</p>
                  </div>
                </div>

                {/* Reason */}
                <div>
                  <p className="text-sm text-gray-600 mb-1">Reason for Leave</p>
                  <p className="text-base bg-gray-50 p-3 rounded border border-gray-200">
                    {selectedRequest.reason}
                  </p>
                </div>

                {/* Attachment */}
                {selectedRequest.attachment && (
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Attachment</p>
                    <a
                      href="#"
                      className="text-BLUE hover:underline text-sm flex items-center gap-2"
                    >
                      <span>📎</span>
                      <span>{selectedRequest.attachment}</span>
                    </a>
                  </div>
                )}

                {/* Remarks Field */}
                <div>
                  <TextArea
                    label="Comment / Remarks"
                    placeholder="Enter your remarks or comments..."
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    name="remarks"
                  />
                </div>
              </div>

              {/* Approval Actions */}
              <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4 pt-4 border-t">
                <button
                  onClick={() => {
                    setSelectedRequest(null);
                    setRemarks("");
                  }}
                  className="px-4 sm:px-6 py-2 bg-gray-200 text-DARKGRAY rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReject}
                  disabled={isProcessing}
                  className="px-4 sm:px-6 py-2 bg-red-600 text-WHITE rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  {isProcessing ? "Processing..." : "Reject"}
                </button>
                <button
                  onClick={handleApprove}
                  disabled={isProcessing}
                  className="px-4 sm:px-6 py-2 bg-green-600 text-WHITE rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  {isProcessing ? "Processing..." : "Approve"}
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

export default ApprovalInterface;

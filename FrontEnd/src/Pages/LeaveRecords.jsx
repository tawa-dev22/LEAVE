import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import SelectInput from "../components/SelectInput";
import TextInput from "../components/TextInput";
import { useUser } from "../context/UserContext";

const LeaveRecords = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    dateFrom: "",
    dateTo: "",
    department: "",
    status: "",
  });

  const departments = ["All", "Finance", "HR", "IT", "Administration", "Operations", "Legal"];
  const statuses = ["All", "Pending", "Approved", "Rejected"];

  // Mock data
  const leaveRecords = [
    {
      id: 1,
      employeeName: "John Doe",
      employeeID: "EC12345",
      department: "Finance",
      leaveType: "Annual Leave",
      startDate: "2024-01-15",
      endDate: "2024-01-20",
      numberOfDays: 6,
      status: "Approved",
      submissionDate: "2024-01-10",
      supervisorRemarks: "Approved",
    },
    {
      id: 2,
      employeeName: "Jane Smith",
      employeeID: "EC12346",
      department: "HR",
      leaveType: "Sick Leave",
      startDate: "2024-02-05",
      endDate: "2024-02-07",
      numberOfDays: 3,
      status: "Pending",
      submissionDate: "2024-02-01",
      supervisorRemarks: "",
    },
    {
      id: 3,
      employeeName: "Michael Johnson",
      employeeID: "EC12347",
      department: "IT",
      leaveType: "Casual Leave",
      startDate: "2024-01-25",
      endDate: "2024-01-25",
      numberOfDays: 1,
      status: "Rejected",
      submissionDate: "2024-01-24",
      supervisorRemarks: "Insufficient notice",
    },
    {
      id: 4,
      employeeName: "Sarah Williams",
      employeeID: "EC12348",
      department: "Finance",
      leaveType: "Annual Leave",
      startDate: "2024-03-10",
      endDate: "2024-03-15",
      numberOfDays: 6,
      status: "Approved",
      submissionDate: "2024-02-28",
      supervisorRemarks: "Approved",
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

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleExportPDF = () => {
    alert("Exporting to PDF...");
    // In real app, this would generate and download a PDF
  };

  const handleExportExcel = () => {
    alert("Exporting to Excel...");
    // In real app, this would generate and download an Excel file
  };

  useEffect(() => {
    if (!user || user.role !== "Admin") {
      navigate("/signin");
    }
  }, [user, navigate]);

  if (!user || user.role !== "Admin") {
    return null;
  }

  const filteredRecords = leaveRecords.filter((record) => {
    if (filters.department && filters.department !== "All" && record.department !== filters.department) {
      return false;
    }
    if (filters.status && filters.status !== "All" && record.status !== filters.status) {
      return false;
    }
    if (filters.dateFrom && record.startDate < filters.dateFrom) {
      return false;
    }
    if (filters.dateTo && record.startDate > filters.dateTo) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-BLUE">
      <Navigation userRole={user.role} />
      <div className="py-6 sm:py-8 md:py-10 px-4 sm:px-6">
        <div className="flex items-center justify-center mb-4 sm:mb-6">
          <Header />
        </div>

        <div className="bg-WHITE mt-4 sm:mt-6 rounded-lg shadow-lg w-full max-w-[95%] md:max-w-[90%] lg:max-w-[1200px] p-4 sm:p-6 md:p-8 mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-DARKGRAY mb-4 sm:mb-0">
            Leave Records & Reports
          </h2>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button
              onClick={handleExportPDF}
              className="px-3 sm:px-4 py-2 bg-red-600 text-WHITE rounded-lg hover:bg-red-700 transition-colors text-xs sm:text-sm"
            >
              Export PDF
            </button>
            <button
              onClick={handleExportExcel}
              className="px-3 sm:px-4 py-2 bg-green-600 text-WHITE rounded-lg hover:bg-green-700 transition-colors text-xs sm:text-sm"
            >
              Export Excel
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 mb-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-DARKGRAY mb-4">Filters</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <TextInput
              label="Date From"
              name="dateFrom"
              input_type="date"
              value={filters.dateFrom}
              onChange={handleFilterChange}
            />
            <TextInput
              label="Date To"
              name="dateTo"
              input_type="date"
              value={filters.dateTo}
              onChange={handleFilterChange}
            />
            <SelectInput
              label="Department"
              options={departments}
              name="department"
              value={filters.department}
              onChange={handleFilterChange}
            />
            <SelectInput
              label="Status"
              options={statuses}
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
            />
          </div>
        </div>

        {/* Records Count */}
        <div className="mb-4">
          <p className="text-sm sm:text-base text-gray-600">
            Showing <span className="font-semibold">{filteredRecords.length}</span> of{" "}
            <span className="font-semibold">{leaveRecords.length}</span> records
          </p>
        </div>

        {/* Records Table */}
        <div className="overflow-x-auto">
          {/* Desktop Table View */}
          <div className="hidden md:block">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Employee Name</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Employee ID</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Department</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Leave Type</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Leave Period</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Days</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Status</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Submission Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-3 text-sm">{record.employeeName}</td>
                    <td className="border border-gray-300 p-3 text-sm">{record.employeeID}</td>
                    <td className="border border-gray-300 p-3 text-sm">{record.department}</td>
                    <td className="border border-gray-300 p-3 text-sm">{record.leaveType}</td>
                    <td className="border border-gray-300 p-3 text-sm">
                      {formatDate(record.startDate)} - {formatDate(record.endDate)}
                    </td>
                    <td className="border border-gray-300 p-3 text-sm">{record.numberOfDays}</td>
                    <td className="border border-gray-300 p-3">
                      <span className={`px-2 py-1 rounded text-xs font-semibold border ${getStatusColor(record.status)}`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="border border-gray-300 p-3 text-sm">{formatDate(record.submissionDate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {filteredRecords.map((record) => (
              <div
                key={record.id}
                className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold text-DARKGRAY">{record.employeeName}</p>
                    <p className="text-xs text-gray-600">{record.employeeID} • {record.department}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-semibold border ${getStatusColor(record.status)}`}>
                    {record.status}
                  </span>
                </div>
                <div className="space-y-2 text-xs sm:text-sm">
                  <p><span className="text-gray-600">Leave Type:</span> {record.leaveType}</p>
                  <p><span className="text-gray-600">Period:</span> {formatDate(record.startDate)} - {formatDate(record.endDate)}</p>
                  <p><span className="text-gray-600">Days:</span> {record.numberOfDays}</p>
                  <p><span className="text-gray-600">Submitted:</span> {formatDate(record.submissionDate)}</p>
                  {record.supervisorRemarks && (
                    <p><span className="text-gray-600">Remarks:</span> {record.supervisorRemarks}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default LeaveRecords;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import TextInput from "../components/TextInput";
import Buttons from "../components/Buttons";
import { useUser } from "../context/UserContext";

const LeaveTypeManagement = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    if (!user || user.role !== "Admin") {
      navigate("/signin");
    }
  }, [user, navigate]);

  if (!user || user.role !== "Admin") {
    return null;
  }
  const [editingLeaveType, setEditingLeaveType] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    maxDays: "",
    carryForward: false,
    carryForwardDays: "",
    description: "",
  });

  // Mock data
  const [leaveTypes, setLeaveTypes] = useState([
    {
      id: 1,
      name: "Annual Leave",
      maxDays: 30,
      carryForward: true,
      carryForwardDays: 5,
      description: "Standard annual leave entitlement",
    },
    {
      id: 2,
      name: "Sick Leave",
      maxDays: 10,
      carryForward: false,
      carryForwardDays: 0,
      description: "Medical leave for illness",
    },
    {
      id: 3,
      name: "Casual Leave",
      maxDays: 5,
      carryForward: false,
      carryForwardDays: 0,
      description: "Short-term personal leave",
    },
    {
      id: 4,
      name: "Maternity Leave",
      maxDays: 90,
      carryForward: false,
      carryForwardDays: 0,
      description: "Maternity leave for new mothers",
    },
  ]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleAddLeaveType = () => {
    setShowAddForm(true);
    setEditingLeaveType(null);
    setFormData({
      name: "",
      maxDays: "",
      carryForward: false,
      carryForwardDays: "",
      description: "",
    });
  };

  const handleEditLeaveType = (leaveType) => {
    setEditingLeaveType(leaveType);
    setShowAddForm(true);
    setFormData(leaveType);
  };

  const handleSave = () => {
    if (editingLeaveType) {
      // Update existing leave type
      setLeaveTypes(
        leaveTypes.map((lt) =>
          lt.id === editingLeaveType.id
            ? { ...formData, id: editingLeaveType.id, maxDays: parseInt(formData.maxDays) }
            : lt
        )
      );
    } else {
      // Add new leave type
      const newLeaveType = {
        ...formData,
        id: leaveTypes.length + 1,
        maxDays: parseInt(formData.maxDays),
        carryForwardDays: formData.carryForward ? parseInt(formData.carryForwardDays) : 0,
      };
      setLeaveTypes([...leaveTypes, newLeaveType]);
    }
    setShowAddForm(false);
    setEditingLeaveType(null);
    setFormData({
      name: "",
      maxDays: "",
      carryForward: false,
      carryForwardDays: "",
      description: "",
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this leave type?")) {
      setLeaveTypes(leaveTypes.filter((lt) => lt.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-BLUE">
      <Navigation userRole={user.role} />
      <div className="py-6 sm:py-8 md:py-10 px-4 sm:px-6">
        <div className="flex items-center justify-center mb-4 sm:mb-6">
          <Header />
        </div>

        <div className="bg-WHITE mt-4 sm:mt-6 rounded-lg shadow-lg w-full max-w-[95%] md:max-w-[90%] lg:max-w-[1000px] p-4 sm:p-6 md:p-8 mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-DARKGRAY mb-4 sm:mb-0">
            Leave Type Management
          </h2>
          <button
            onClick={handleAddLeaveType}
            className="px-4 sm:px-6 py-2 bg-BLUE text-WHITE rounded-lg hover:bg-DARKGRAY transition-colors text-sm sm:text-base"
          >
            + Add Leave Type
          </button>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-gray-50 rounded-lg p-4 sm:p-6 mb-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-DARKGRAY mb-4">
              {editingLeaveType ? "Edit Leave Type" : "Add New Leave Type"}
            </h3>
            <div className="space-y-4 sm:space-y-6">
              <TextInput
                label="Leave Type Name"
                name="name"
                placeholder="e.g., Annual Leave, Sick Leave"
                value={formData.name}
                onChange={handleInputChange}
              />
              <TextInput
                label="Maximum Leave Days"
                name="maxDays"
                input_type="number"
                placeholder="Enter maximum days"
                value={formData.maxDays}
                onChange={handleInputChange}
              />
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="carryForward"
                  name="carryForward"
                  checked={formData.carryForward}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-BLUE border-gray-300 rounded focus:ring-BLUE"
                />
                <label htmlFor="carryForward" className="text-sm sm:text-base text-DARKGRAY">
                  Allow Carry Forward
                </label>
              </div>
              {formData.carryForward && (
                <TextInput
                  label="Maximum Carry Forward Days"
                  name="carryForwardDays"
                  input_type="number"
                  placeholder="Enter maximum carry forward days"
                  value={formData.carryForwardDays}
                  onChange={handleInputChange}
                />
              )}
              <div>
                <label className="block text-DARKGRAY-xl font-medium mb-2 text-sm sm:text-base">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full bg-transparent placeholder:text-LIGHTGRAY text-DARKGRAY text-sm sm:text-base border border-slate-200 rounded pl-3 pr-6 sm:pr-8 py-2 sm:py-2.5 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-400 shadow-sm focus:shadow-md resize-y"
                  placeholder="Enter description"
                />
              </div>
            </div>
            <div className="flex gap-3 sm:gap-4 mt-6">
              <button
                onClick={handleSave}
                className="px-4 sm:px-6 py-2 bg-BLUE text-WHITE rounded-lg hover:bg-DARKGRAY transition-colors"
              >
                {editingLeaveType ? "Update Leave Type" : "Add Leave Type"}
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setEditingLeaveType(null);
                }}
                className="px-4 sm:px-6 py-2 bg-gray-200 text-DARKGRAY rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Leave Types List */}
        <div className="overflow-x-auto">
          {/* Desktop Table View */}
          <div className="hidden md:block">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Leave Type</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Max Days</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Carry Forward</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Carry Forward Days</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Description</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveTypes.map((leaveType) => (
                  <tr key={leaveType.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-3 text-sm font-medium">{leaveType.name}</td>
                    <td className="border border-gray-300 p-3 text-sm">{leaveType.maxDays}</td>
                    <td className="border border-gray-300 p-3 text-sm">
                      {leaveType.carryForward ? "Yes" : "No"}
                    </td>
                    <td className="border border-gray-300 p-3 text-sm">
                      {leaveType.carryForwardDays || "—"}
                    </td>
                    <td className="border border-gray-300 p-3 text-sm text-gray-600">
                      {leaveType.description}
                    </td>
                    <td className="border border-gray-300 p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditLeaveType(leaveType)}
                          className="text-xs sm:text-sm text-BLUE hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(leaveType.id)}
                          className="text-xs sm:text-sm text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {leaveTypes.map((leaveType) => (
              <div
                key={leaveType.id}
                className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-DARKGRAY text-base">{leaveType.name}</h3>
                </div>
                <div className="space-y-2 text-xs sm:text-sm mb-3">
                  <p><span className="text-gray-600">Max Days:</span> {leaveType.maxDays}</p>
                  <p><span className="text-gray-600">Carry Forward:</span> {leaveType.carryForward ? "Yes" : "No"}</p>
                  {leaveType.carryForward && (
                    <p><span className="text-gray-600">Carry Forward Days:</span> {leaveType.carryForwardDays}</p>
                  )}
                  <p><span className="text-gray-600">Description:</span> {leaveType.description}</p>
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => handleEditLeaveType(leaveType)}
                    className="text-xs text-BLUE hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(leaveType.id)}
                    className="text-xs text-red-600 hover:underline ml-2"
                  >
                    Delete
                  </button>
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

export default LeaveTypeManagement;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import TextInput from "../components/TextInput";
import SelectInput from "../components/SelectInput";
import TextArea from "../components/TextAreaInput";
import Buttons from "../components/Buttons";
import Headers from "../components/Headers";
import { useUser } from "../context/UserContext";

const LeaveApplicationForm = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    employeeName: "",
    employeeID: "",
    department: "",
    leaveType: "",
    startDate: "",
    endDate: "",
    numberOfDays: "",
    reason: "",
    attachment: null,
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        employeeName: user.name || "",
        employeeID: user.employeeID || "",
        department: user.department || "",
      }));
    } else {
      // Redirect to login if not authenticated
      navigate("/signin");
    }
  }, [user, navigate]);

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const leaveTypes = [
    "Annual Leave",
    "Sick Leave",
    "Casual Leave",
    "Maternity Leave",
    "Paternity Leave",
    "Study Leave",
    "Special Leave",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }

    // Auto-calculate number of days when dates change
    if (name === "startDate" || name === "endDate") {
      if (formData.startDate && formData.endDate) {
        const start = new Date(name === "startDate" ? value : formData.startDate);
        const end = new Date(name === "endDate" ? value : formData.endDate);
        if (end >= start) {
          const diffTime = Math.abs(end - start);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
          setFormData((prev) => ({ ...prev, numberOfDays: diffDays.toString() }));
        }
      }
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, attachment: file });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.leaveType) {
      newErrors.leaveType = "Leave type is required";
    }

    if (!formData.startDate) {
      newErrors.startDate = "Start date is required";
    }

    if (!formData.endDate) {
      newErrors.endDate = "End date is required";
    }

    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      if (end < start) {
        newErrors.endDate = "End date must be after start date";
      }
    }

    if (!formData.reason || formData.reason.trim() === "") {
      newErrors.reason = "Reason for leave is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage("");

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMessage("Leave application submitted successfully!");
      // Reset form after successful submission
      setTimeout(() => {
        handleReset();
      }, 2000);
    }, 1000);
  };

  const handleReset = () => {
    setFormData({
      employeeName: "John Doe",
      employeeID: "EC12345",
      department: "Finance",
      leaveType: "",
      startDate: "",
      endDate: "",
      numberOfDays: "",
      reason: "",
      attachment: null,
    });
    setErrors({});
    setSuccessMessage("");
  };

  if (!user) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-BLUE">
      <Navigation userRole={user.role} />
      <div className="py-6 sm:py-8 md:py-10 px-4 sm:px-6">
        <div className="flex items-center justify-center mb-4 sm:mb-6">
          <Header />
        </div>

        <div className="bg-WHITE mt-4 sm:mt-6 rounded-lg shadow-lg w-full max-w-[90%] md:max-w-[80%] lg:max-w-[1000px] p-4 sm:p-6 md:p-8 mx-auto">
        <Headers h3="Apply for Leave" />

        {/* Logged-in user details (read-only) */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 mb-6 border border-gray-200">
          <h3 className="text-lg sm:text-xl font-semibold text-DARKGRAY mb-4">Employee Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Employee Name</p>
              <p className="text-sm sm:text-base font-medium text-DARKGRAY">{formData.employeeName}</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Employee ID</p>
              <p className="text-sm sm:text-base font-medium text-DARKGRAY">{formData.employeeID}</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Department / Unit</p>
              <p className="text-sm sm:text-base font-medium text-DARKGRAY">{formData.department}</p>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            <p className="text-sm sm:text-base">{successMessage}</p>
          </div>
        )}

        {/* Validation Errors */}
        {Object.keys(errors).length > 0 && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            <p className="text-sm sm:text-base font-semibold mb-2">Please fix the following errors:</p>
            <ul className="list-disc list-inside text-xs sm:text-sm">
              {Object.values(errors).map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
            <div>
              <SelectInput
                label="Leave Type"
                options={leaveTypes}
                name="leaveType"
                value={formData.leaveType}
                onChange={handleInputChange}
              />
              {errors.leaveType && (
                <p className="text-red-600 text-xs sm:text-sm mt-1">{errors.leaveType}</p>
              )}
            </div>

            <div>
              <TextInput
                label="Number of Leave Days"
                name="numberOfDays"
                input_type="number"
                placeholder="Auto-calculated"
                value={formData.numberOfDays}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
            <div>
              <TextInput
                label="Start Date"
                name="startDate"
                input_type="date"
                value={formData.startDate}
                onChange={handleInputChange}
              />
              {errors.startDate && (
                <p className="text-red-600 text-xs sm:text-sm mt-1">{errors.startDate}</p>
              )}
            </div>

            <div>
              <TextInput
                label="End Date"
                name="endDate"
                input_type="date"
                value={formData.endDate}
                onChange={handleInputChange}
              />
              {errors.endDate && (
                <p className="text-red-600 text-xs sm:text-sm mt-1">{errors.endDate}</p>
              )}
            </div>
          </div>

          <div className="mb-4 sm:mb-6">
            <TextArea
              label="Reason for Leave"
              name="reason"
              placeholder="Please provide a detailed reason for your leave request..."
              value={formData.reason}
              onChange={handleInputChange}
            />
            {errors.reason && (
              <p className="text-red-600 text-xs sm:text-sm mt-1">{errors.reason}</p>
            )}
          </div>

          {/* Attachment Upload */}
          <div className="mb-4 sm:mb-6">
            <label className="block text-DARKGRAY-xl font-medium mb-2 text-sm sm:text-base">
              Attachment (Optional - e.g., Medical Note)
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="w-full bg-transparent text-DARKGRAY text-sm sm:text-base border border-slate-200 rounded pl-3 pr-6 sm:pr-8 py-2 sm:py-2.5 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-400 shadow-sm focus:shadow-md"
            />
            {formData.attachment && (
              <p className="text-xs sm:text-sm text-gray-600 mt-2">
                Selected: {formData.attachment.name}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
            <div className="w-full sm:w-auto sm:min-w-[200px]">
              <Buttons
                label={isSubmitting ? "Submitting..." : "Submit Application"}
                type="submit"
              />
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="w-full sm:w-auto sm:min-w-[200px] border border-DARKGRAY-300 rounded-xl text-base sm:text-lg md:text-xl bg-WHITE hover:bg-gray-100 text-DARKGRAY font-MARTEL_SANS-bold py-2 sm:py-2.5 md:py-3 px-4 sm:px-6 md:px-8 transition-colors"
            >
              Reset / Cancel
            </button>
          </div>
        </form>
        </div>
      </div>
    </div>
  );
};

export default LeaveApplicationForm;

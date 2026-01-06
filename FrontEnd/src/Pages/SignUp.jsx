import { Link, useNavigate } from "react-router-dom";
import TextInput from "../components/TextInput";
import Headers from "../components/Headers";
import Buttons from "../components/Buttons";
import { useState } from "react";
import LeftSidePanel from "../components/LeftSidePanel";
import Header from "../components/Header";
import { useUser } from "../context/UserContext";
import { authAPI } from "../services/api";

const SignUp = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  
  const [formData, setFormData] = useState({
    name: "",
    employee_id: "",
    email: "",
    password: "",
    password_confirmation: "",
    department: "",
    employee_type: "other",
    date_of_joining: "",
    phone: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError(""); // Clear error when user types
    setSuccess(""); // Clear success message
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    // Client-side validation
    if (formData.password !== formData.password_confirmation) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters");
      setIsLoading(false);
      return;
    }

    try {
      // Prepare data for API
      const registrationData = {
        name: formData.name,
        employee_id: formData.employee_id,
        email: formData.email,
        password: formData.password,
        password_confirmation: formData.password_confirmation,
        department: formData.department,
        employee_type: formData.employee_type,
        date_of_joining: formData.date_of_joining,
        phone: formData.phone || undefined,
      };

      // Call API to register
      const response = await authAPI.register(registrationData);
      
      // Store user data with token
      const userData = {
        ...response.user,
        token: response.token,
      };
      
      login(userData);
      setSuccess("Account created successfully! Redirecting...");

      // Redirect to appropriate page based on role
      setTimeout(() => {
        if (response.user.role === "Admin" || response.user.role === "SuperAdmin") {
          navigate("/admin/dashboard");
        } else if (response.user.role === "Supervisor") {
          navigate("/approval-interface");
        } else {
          navigate("/leave-status");
        }
      }, 1500);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-BLUE flex flex-col items-center">

      <div className="w-[1100px] flex flex-col min-h-screen">
        
        <div className="pt-10 w-full flex flex-col">

          {/* Header Section */}
          <div className="w-full [&>*]:w-full [&>*]:max-w-none">
            <Header />
          </div>
        </div>

        <div className="flex-grow flex items-center justify-center w-full">
          <div className="w-full h-[600px] bg-white rounded-3xl shadow-xl flex overflow-hidden">

            {/* ---------- Left side panel ---------- */}
            <div className="w-1/2 bg-white flex items-center justify-center overflow-hidden">
              <LeftSidePanel />
            </div>

            {/* ---------- Right side Panel ---------- */}
            <div className="w-1/2 text-DARKGRAY h-full overflow-y-auto p-10">
              <form className="w-full" onSubmit={handleSubmit}>
                <Headers h3="Create an account" />

                <div className="mt-4 text-base mb-6">
                  <label>Already have an account?</label>
                  <Link
                    to="/signin"
                    className="font-semibold underline ml-2 text-blue-600 hover:text-blue-800 cursor-pointer"
                  >
                    Log in
                  </Link>
                </div>

                {error && (
                  <div className="bg-red-100 border border-red-400 text-red-700 rounded-lg p-3 mb-4">
                    <p className="text-sm">{error}</p>
                  </div>
                )}

                {success && (
                  <div className="bg-green-100 border border-green-400 text-green-700 rounded-lg p-3 mb-4">
                    <p className="text-sm">{success}</p>
                  </div>
                )}

                <div className="flex flex-col md:flex-row gap-4">
                  <TextInput
                    label="Full Name"
                    input_type="text"
                    placeholder="Enter your full name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />

                  <TextInput
                    label="EC Number"
                    input_type="text"
                    placeholder="Enter your EC number"
                    name="employee_id"
                    value={formData.employee_id}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <TextInput
                  label="Email"
                  input_type="email"
                  placeholder="Enter your email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />

                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Department
                    </label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      placeholder="Enter your department"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Employee Type
                    </label>
                    <select
                      name="employee_type"
                      value={formData.employee_type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="other">Other</option>
                      <option value="teacher">Teacher</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date of Joining
                    </label>
                    <input
                      type="date"
                      name="date_of_joining"
                      value={formData.date_of_joining}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="flex-1">
                    <TextInput
                      label="Phone (Optional)"
                      input_type="tel"
                      placeholder="Enter your phone number"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <TextInput
                  label="Password"
                  input_type="password"
                  placeholder="At least 8 characters"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />

                <TextInput
                  label="Confirm Password"
                  input_type="password"
                  placeholder="Confirm your password"
                  name="password_confirmation"
                  value={formData.password_confirmation}
                  onChange={handleInputChange}
                  required
                />

                <Buttons 
                  label={isLoading ? "Creating Account..." : "Sign Up"} 
                  type="submit"
                  disabled={isLoading}
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

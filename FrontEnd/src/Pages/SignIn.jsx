import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TextInput from "../components/TextInput";
import Headers from "../components/Headers";
import Buttons from "../components/Buttons";
import LeftSidePanel from "../components/LeftSidePanel";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import { useUser } from "../context/UserContext";
import { authAPI } from "../services/api";

const SignIn = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  const [formData, setFormData] = useState({
    ecnumber: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError(""); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const { ecnumber, password } = formData;
      
      // Call API to login
      const response = await authAPI.login(ecnumber, password);
      
      // Store user data with token
      const userData = {
        ...response.user,
        token: response.token,
      };
      
      login(userData);

      // Redirect based on role
      if (response.user.role === "Admin" || response.user.role === "SuperAdmin") {
        navigate("/admin/dashboard");
      } else if (response.user.role === "Supervisor") {
        navigate("/approval-interface");
      } else {
        navigate("/leave-status");
      }
    } catch (err) {
      setError(err.message || "Invalid EC Number or Password. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-BLUE flex flex-col items-center px-4 sm:px-6 lg:px-8">

      <div className="w-full max-w-[1100px] flex flex-col min-h-screen">
        
        <div className="pt-6 sm:pt-8 md:pt-10 w-full flex flex-col">

          {/* Header Section */}
          <div className="w-full [&>*]:w-full [&>*]:max-w-none">
            <Header />
          </div>
        </div>

        <div className="flex-grow flex items-center justify-center w-full py-6 sm:py-8">
          <div className="w-full min-h-[600px] bg-white rounded-2xl sm:rounded-3xl shadow-xl flex flex-col lg:flex-row overflow-hidden">

            {/* ---------- Left side panel ---------- */}
            <div className="hidden lg:flex lg:w-1/2 bg-white items-center justify-center overflow-hidden">
              <LeftSidePanel />
            </div>

            {/* ---------- Right side panel ---------- */}
            <div className="w-full lg:w-1/2 bg-white p-6 sm:p-8 md:p-10 lg:p-12">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-old_standard font-bold mb-2">
                Welcome Back!!
              </h1>

              <Headers h3="Sign In" />

              {/* Temporary Login Credentials Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-4">
                <p className="text-xs sm:text-sm font-semibold text-blue-800 mb-2">Test Credentials:</p>
                <div className="text-xs sm:text-sm text-blue-700 space-y-1">
                  <p><strong>Admin:</strong> EC: admin | Pass: admin123</p>
                  <p><strong>Supervisor:</strong> EC: supervisor | Pass: supervisor123</p>
                  <p className="mt-2 text-xs text-gray-600 italic">Employees can create accounts via Sign Up</p>
                </div>
              </div>

              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 rounded-lg p-3 mb-4">
                  <p className="text-xs sm:text-sm">{error}</p>
                </div>
              )}

              <form className="w-full mt-6" onSubmit={handleSubmit}>
                <TextInput
                  label="EC Number"
                  name="ecnumber"
                  placeholder="Enter your EC number"
                  value={formData.ecnumber}
                  onChange={handleInputChange}
                />

                <TextInput
                  type="password"
                  label="Password"
                  name="password"
                  placeholder="*******"
                  value={formData.password}
                  onChange={handleInputChange}
                />

                <Buttons
                  label={isLoading ? "Signing In..." : "Sign In"}
                  type="submit"
                />
                
                <p className="mt-4 text-sm text-center sm:text-left">
                  Don't have an account?{" "}
                  <Link
                    to="/signup"
                    className="font-semibold underline text-blue-600 hover:text-blue-800 cursor-pointer">
                    Sign Up
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;

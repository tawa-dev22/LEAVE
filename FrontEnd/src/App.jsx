import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "./context/UserContext";
import LoadingScreen from "./Pages/LoadingScreen";
import SignIn from "./Pages/SignIn";
import SignUp from "./Pages/SignUp";
import LeaveApplicationForm from "./Pages/LeaveApplicationForm";
import LeaveStatusDashboard from "./Pages/LeaveStatusDashboard";
import ApprovalInterface from "./Pages/ApprovalInterface";
import AdminDashboard from "./Pages/AdminDashboard";
import UserManagement from "./Pages/UserManagement";
import LeaveTypeManagement from "./Pages/LeaveTypeManagement";
import LeaveRecords from "./Pages/LeaveRecords";
import SystemSettings from "./Pages/SystemSettings";

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LoadingScreen />} />
          <Route path="/loading" element={<LoadingScreen />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Employee Routes */}
          <Route path="/leave-application" element={<LeaveApplicationForm />} />
          <Route path="/leave-status" element={<LeaveStatusDashboard />} />

          {/* Supervisor Routes */}
          <Route path="/approval-interface" element={<ApprovalInterface />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/leave-types" element={<LeaveTypeManagement />} />
          <Route path="/admin/leave-records" element={<LeaveRecords />} />
          <Route path="/admin/settings" element={<SystemSettings />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;

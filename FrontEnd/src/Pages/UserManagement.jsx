import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import TextInput from "../components/TextInput";
import SelectInput from "../components/SelectInput";
import Buttons from "../components/Buttons";
import { useUser } from "../context/UserContext";

const UserManagement = () => {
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
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    employeeID: "",
    department: "",
    role: "",
    email: "",
    phone: "",
    status: "active",
  });

  const departments = [
    "Finance",
    "HR",
    "IT",
    "Administration",
    "Operations",
    "Legal",
  ];

  const roles = ["Employee", "Supervisor", "Admin"];

  // Mock data
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      employeeID: "EC12345",
      department: "Finance",
      role: "Employee",
      email: "john.doe@example.com",
      phone: "+263 77 123 4567",
      status: "active",
    },
    {
      id: 2,
      name: "Jane Smith",
      employeeID: "EC12346",
      department: "HR",
      role: "Supervisor",
      email: "jane.smith@example.com",
      phone: "+263 77 234 5678",
      status: "active",
    },
    {
      id: 3,
      name: "Michael Johnson",
      employeeID: "EC12347",
      department: "IT",
      role: "Admin",
      email: "michael.j@example.com",
      phone: "+263 77 345 6789",
      status: "active",
    },
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddUser = () => {
    setShowAddForm(true);
    setEditingUser(null);
    setFormData({
      name: "",
      employeeID: "",
      department: "",
      role: "",
      email: "",
      phone: "",
      status: "active",
    });
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowAddForm(true);
    setFormData(user);
  };

  const handleSave = () => {
    if (editingUser) {
      // Update existing user
      setUsers(users.map((u) => (u.id === editingUser.id ? { ...formData, id: editingUser.id } : u)));
    } else {
      // Add new user
      const newUser = { ...formData, id: users.length + 1 };
      setUsers([...users, newUser]);
    }
    setShowAddForm(false);
    setEditingUser(null);
    setFormData({
      name: "",
      employeeID: "",
      department: "",
      role: "",
      email: "",
      phone: "",
      status: "active",
    });
  };

  const handleToggleStatus = (userId) => {
    setUsers(
      users.map((u) =>
        u.id === userId ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u
      )
    );
  };

  const handleDelete = (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((u) => u.id !== userId));
    }
  };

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
            User Management
          </h2>
          <button
            onClick={handleAddUser}
            className="px-4 sm:px-6 py-2 bg-BLUE text-WHITE rounded-lg hover:bg-DARKGRAY transition-colors text-sm sm:text-base"
          >
            + Add New User
          </button>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-gray-50 rounded-lg p-4 sm:p-6 mb-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-DARKGRAY mb-4">
              {editingUser ? "Edit User" : "Add New User"}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <TextInput
                label="Name"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleInputChange}
              />
              <TextInput
                label="Employee ID"
                name="employeeID"
                placeholder="Enter employee ID"
                value={formData.employeeID}
                onChange={handleInputChange}
              />
              <SelectInput
                label="Department"
                options={departments}
                name="department"
                value={formData.department}
                onChange={handleInputChange}
              />
              <SelectInput
                label="Role"
                options={roles}
                name="role"
                value={formData.role}
                onChange={handleInputChange}
              />
              <TextInput
                label="Email"
                name="email"
                input_type="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleInputChange}
              />
              <TextInput
                label="Phone"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleInputChange}
              />
              <SelectInput
                label="Status"
                options={["active", "inactive"]}
                name="status"
                value={formData.status}
                onChange={handleInputChange}
              />
            </div>
            <div className="flex gap-3 sm:gap-4 mt-6">
              <button
                onClick={handleSave}
                className="px-4 sm:px-6 py-2 bg-BLUE text-WHITE rounded-lg hover:bg-DARKGRAY transition-colors"
              >
                {editingUser ? "Update User" : "Add User"}
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setEditingUser(null);
                }}
                className="px-4 sm:px-6 py-2 bg-gray-200 text-DARKGRAY rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Users Table */}
        <div className="overflow-x-auto">
          {/* Desktop Table View */}
          <div className="hidden md:block">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Name</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Employee ID</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Department</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Role</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Contact</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Status</th>
                  <th className="border border-gray-300 p-3 text-left text-sm font-semibold text-DARKGRAY">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-3 text-sm">{user.name}</td>
                    <td className="border border-gray-300 p-3 text-sm">{user.employeeID}</td>
                    <td className="border border-gray-300 p-3 text-sm">{user.department}</td>
                    <td className="border border-gray-300 p-3 text-sm">{user.role}</td>
                    <td className="border border-gray-300 p-3 text-sm">
                      <div className="text-xs">
                        <p>{user.email}</p>
                        <p className="text-gray-600">{user.phone}</p>
                      </div>
                    </td>
                    <td className="border border-gray-300 p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          user.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="border border-gray-300 p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditUser(user)}
                          className="text-xs sm:text-sm text-BLUE hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleToggleStatus(user.id)}
                          className="text-xs sm:text-sm text-yellow-600 hover:underline"
                        >
                          {user.status === "active" ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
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
            {users.map((user) => (
              <div
                key={user.id}
                className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold text-DARKGRAY">{user.name}</p>
                    <p className="text-xs text-gray-600">{user.employeeID}</p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      user.status === "active"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {user.status}
                  </span>
                </div>
                <div className="space-y-2 text-xs sm:text-sm mb-3">
                  <p><span className="text-gray-600">Department:</span> {user.department}</p>
                  <p><span className="text-gray-600">Role:</span> {user.role}</p>
                  <p><span className="text-gray-600">Email:</span> {user.email}</p>
                  <p><span className="text-gray-600">Phone:</span> {user.phone}</p>
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => handleEditUser(user)}
                    className="text-xs text-BLUE hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleToggleStatus(user.id)}
                    className="text-xs text-yellow-600 hover:underline ml-2"
                  >
                    {user.status === "active" ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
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

export default UserManagement;

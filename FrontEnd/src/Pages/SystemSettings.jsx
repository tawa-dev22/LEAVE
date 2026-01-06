import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import TextInput from "../components/TextInput";
import SelectInput from "../components/SelectInput";
import Buttons from "../components/Buttons";
import TextArea from "../components/TextAreaInput";
import { useUser } from "../context/UserContext";

const SystemSettings = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    leaveYearStart: "01-01",
    leaveYearEnd: "12-31",
    notificationEmail: true,
    notificationSMS: false,
    publicHolidays: [
      { id: 1, date: "2024-01-01", name: "New Year's Day" },
      { id: 2, date: "2024-04-18", name: "Independence Day" },
      { id: 3, date: "2024-05-01", name: "Workers' Day" },
      { id: 4, date: "2024-12-25", name: "Christmas Day" },
    ],
  });

  const [newHoliday, setNewHoliday] = useState({ date: "", name: "" });
  const [showHolidayForm, setShowHolidayForm] = useState(false);

  const handleSettingChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleAddHoliday = () => {
    if (newHoliday.date && newHoliday.name) {
      const holiday = {
        id: settings.publicHolidays.length + 1,
        date: newHoliday.date,
        name: newHoliday.name,
      };
      setSettings({
        ...settings,
        publicHolidays: [...settings.publicHolidays, holiday],
      });
      setNewHoliday({ date: "", name: "" });
      setShowHolidayForm(false);
    }
  };

  const handleDeleteHoliday = (id) => {
    setSettings({
      ...settings,
      publicHolidays: settings.publicHolidays.filter((h) => h.id !== id),
    });
  };

  const handleSaveSettings = () => {
    alert("Settings saved successfully!");
    // In real app, this would save to backend
  };

  useEffect(() => {
    if (!user || user.role !== "Admin") {
      navigate("/signin");
    }
  }, [user, navigate]);

  if (!user || user.role !== "Admin") {
    return null;
  }

  return (
    <div className="min-h-screen bg-BLUE">
      <Navigation userRole={user.role} />
      <div className="py-6 sm:py-8 md:py-10 px-4 sm:px-6">
        <div className="flex items-center justify-center mb-4 sm:mb-6">
          <Header />
        </div>

        <div className="bg-WHITE mt-4 sm:mt-6 rounded-lg shadow-lg w-full max-w-[95%] md:max-w-[90%] lg:max-w-[1000px] p-4 sm:p-6 md:p-8 mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-DARKGRAY mb-6 sm:mb-8">
          System Settings
        </h2>

        {/* Leave Year Configuration */}
        <div className="mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-DARKGRAY mb-4">
            Leave Year Configuration
          </h3>
          <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border border-gray-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-DARKGRAY-xl font-medium mb-2 text-sm sm:text-base">
                  Leave Year Start Date (MM-DD)
                </label>
                <input
                  type="text"
                  name="leaveYearStart"
                  value={settings.leaveYearStart}
                  onChange={handleSettingChange}
                  placeholder="01-01"
                  className="w-full bg-transparent text-DARKGRAY text-sm sm:text-base border border-slate-200 rounded pl-3 pr-6 sm:pr-8 py-2 sm:py-2.5 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-400 shadow-sm focus:shadow-md"
                />
              </div>
              <div>
                <label className="block text-DARKGRAY-xl font-medium mb-2 text-sm sm:text-base">
                  Leave Year End Date (MM-DD)
                </label>
                <input
                  type="text"
                  name="leaveYearEnd"
                  value={settings.leaveYearEnd}
                  onChange={handleSettingChange}
                  placeholder="12-31"
                  className="w-full bg-transparent text-DARKGRAY text-sm sm:text-base border border-slate-200 rounded pl-3 pr-6 sm:pr-8 py-2 sm:py-2.5 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-400 shadow-sm focus:shadow-md"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Public Holidays Setup */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
            <h3 className="text-xl sm:text-2xl font-semibold text-DARKGRAY mb-4 sm:mb-0">
              Public Holidays Setup
            </h3>
            <button
              onClick={() => setShowHolidayForm(!showHolidayForm)}
              className="px-3 sm:px-4 py-2 bg-BLUE text-WHITE rounded-lg hover:bg-DARKGRAY transition-colors text-xs sm:text-sm"
            >
              + Add Holiday
            </button>
          </div>

          {showHolidayForm && (
            <div className="bg-gray-50 rounded-lg p-4 sm:p-6 mb-4 border border-gray-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextInput
                  label="Date"
                  name="date"
                  input_type="date"
                  value={newHoliday.date}
                  onChange={(e) => setNewHoliday({ ...newHoliday, date: e.target.value })}
                />
                <TextInput
                  label="Holiday Name"
                  name="name"
                  placeholder="Enter holiday name"
                  value={newHoliday.name}
                  onChange={(e) => setNewHoliday({ ...newHoliday, name: e.target.value })}
                />
              </div>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={handleAddHoliday}
                  className="px-4 py-2 bg-BLUE text-WHITE rounded-lg hover:bg-DARKGRAY transition-colors text-sm"
                >
                  Add Holiday
                </button>
                <button
                  onClick={() => {
                    setShowHolidayForm(false);
                    setNewHoliday({ date: "", name: "" });
                  }}
                  className="px-4 py-2 bg-gray-200 text-DARKGRAY rounded-lg hover:bg-gray-300 transition-colors text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border border-gray-200">
            <div className="space-y-3">
              {settings.publicHolidays.map((holiday) => (
                <div
                  key={holiday.id}
                  className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-3 sm:p-4 rounded border border-gray-200"
                >
                  <div>
                    <p className="font-medium text-DARKGRAY text-sm sm:text-base">{holiday.name}</p>
                    <p className="text-xs sm:text-sm text-gray-600">
                      {new Date(holiday.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteHoliday(holiday.id)}
                    className="text-xs sm:text-sm text-red-600 hover:underline mt-2 sm:mt-0"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-DARKGRAY mb-4">
            Notification Settings
          </h3>
          <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border border-gray-200">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="notificationEmail"
                  name="notificationEmail"
                  checked={settings.notificationEmail}
                  onChange={handleSettingChange}
                  className="w-4 h-4 text-BLUE border-gray-300 rounded focus:ring-BLUE"
                />
                <label htmlFor="notificationEmail" className="text-sm sm:text-base text-DARKGRAY">
                  Send Email Notifications
                </label>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="notificationSMS"
                  name="notificationSMS"
                  checked={settings.notificationSMS}
                  onChange={handleSettingChange}
                  className="w-4 h-4 text-BLUE border-gray-300 rounded focus:ring-BLUE"
                />
                <label htmlFor="notificationSMS" className="text-sm sm:text-base text-DARKGRAY">
                  Send SMS Notifications
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSaveSettings}
            className="px-6 sm:px-8 py-2 sm:py-3 bg-BLUE text-WHITE rounded-lg hover:bg-DARKGRAY transition-colors text-sm sm:text-base font-semibold"
          >
            Save Settings
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;

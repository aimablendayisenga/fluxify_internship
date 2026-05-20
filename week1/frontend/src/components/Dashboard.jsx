import Sidebar from "./Sidebar";
import DashboardCard from "./DashboardCard";
import DarkModeToggle from "./DarkModeToggle";
import { useEffect, useState } from "react";

function Dashboard() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />

      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold dark:text-white">
            Admin Dashboard
          </h1>

          <DarkModeToggle
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DashboardCard title="Users" value="1,240" />

          <DashboardCard title="Revenue" value="$12,400" />

          <DashboardCard title="Orders" value="320" />

          <DashboardCard title="Products" value="85" />

          <DashboardCard title="Messages" value="42" />

          <DashboardCard title="Notifications" value="17" />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
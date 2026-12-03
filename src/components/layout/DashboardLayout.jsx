import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";
import BottomNav from "./BottomNav.jsx";

export default function DashboardLayout() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main pb-20 sm:pb-0">
        <Topbar />
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}

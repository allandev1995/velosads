import { Outlet } from "react-router";

import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";

function AdminLayout() {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-layout__main">
        <Topbar />

        <div className="admin-layout__content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;

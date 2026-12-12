import { Navigate, Route, Routes } from "react-router";

import AdminLayout from "../layouts/AdminLayout.jsx";
import DashboardPage from "../pages/DashboardPage.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="/" element={<DashboardPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;

import { Navigate, Route, Routes } from "react-router";

import AdminLayout from "../layouts/AdminLayout.jsx";

import DashboardPage from "../pages/DashboardPage.jsx";
import CampaignsPage from "../pages/CampaignsPage.jsx";
import CampaignFormPage from "../pages/CampaignFormPage.jsx";
import MediaLibraryPage from "../pages/MediaLibraryPage.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<DashboardPage />} />

        <Route path="campanhas" element={<CampaignsPage />} />

        <Route path="campanhas/nova" element={<CampaignFormPage />} />

        <Route path="midia" element={<MediaLibraryPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;

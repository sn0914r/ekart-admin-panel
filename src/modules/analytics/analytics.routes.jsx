import { Routes, Route } from "react-router-dom";
import AnalyticsPage from "./pages/AnalyticsPage";

const AnalyticsRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<AnalyticsPage />} />
    </Routes>
  );
};

export default AnalyticsRoutes;


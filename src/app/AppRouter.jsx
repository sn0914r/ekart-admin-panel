import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import styled from "@emotion/styled";
import { MainLayout } from "@shared/layout";
import { ProtectedRoute, Loader } from "@shared/components";
import { NotFoundPage, ForbiddenPage } from "./pages";
import { useAuthStore } from "@app/store/authStore";
import { useDynamicDocumentTitle } from "@shared/hooks";

// Lazy-loaded route modules for bundle splitting
const ProductsRoutes = lazy(() => import("@modules/products/products.routes"));
const AuthRoutes = lazy(() => import("@modules/auth/auth.routes"));
const OrderRoutes = lazy(() => import("@modules/orders/orders.routes"));
const DashboardRoutes = lazy(() => import("@modules/dashboard/dashboard.routes"));
const UserRoutes = lazy(() => import("@modules/users/users.routes"));
const AnalyticsRoute = lazy(() => import("@modules/analytics/analytics.routes"));

const S = {
  LoaderWrapper: styled.div`
    min-height: 350px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
};

const RouteLoader = () => (
  <S.LoaderWrapper>
    <Loader />
  </S.LoaderWrapper>
);

const AppRouter = () => {
  useDynamicDocumentTitle();
  const isHydrated = useAuthStore((state) => state.isHydrated);

  if (!isHydrated) return null;

  return (
    <Routes>
      <Route
        path="/auth/*"
        element={
          <Suspense fallback={<RouteLoader />}>
            <AuthRoutes />
          </Suspense>
        }
      />
      <Route
        path="/*"
        element={
          <ProtectedRoute allowedRoles={["admin", "demo-admin"]}>
            <MainLayout>
              <Suspense fallback={<RouteLoader />}>
                <Routes>
                  <Route path="/" element={<DashboardRoutes />} />
                  <Route path="/products/*" element={<ProductsRoutes />} />
                  <Route path="/orders/*" element={<OrderRoutes />} />
                  <Route path="/users/*" element={<UserRoutes />} />
                  <Route path="/analytics/*" element={<AnalyticsRoute />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route path="/forbidden" element={<ForbiddenPage />} />
    </Routes>
  );
};

export default AppRouter;

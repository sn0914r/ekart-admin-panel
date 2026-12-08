import styled from "@emotion/styled";
import { Loader, ErrorState } from "@shared/components";
import { useDashboard } from "../hooks";
import {
  DashboardStats,
  RecentOrders,
  LowStockAlerts,
  RecentActivity,
} from "../components";

const S = {
  PageLayout: styled.div`
    flex: 1;
    overflow-y: auto;
    margin: -24px;
    padding: 24px;
    display: flex;
    flex-direction: column;
  `,
};

const DashboardPage = () => {
  const {
    stats,
    recentOrders,
    lowStockItems,
    recentActivity,
    isLoading,
    isError,
    error,
    refetch,
  } = useDashboard();

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <div className="container-fluid pt-4">
        <ErrorState
          title="Failed to load dashboard"
          message={error?.message}
          onRetry={refetch}
        />
      </div>
    );

  return (
    <S.PageLayout>
      <div className="container-fluid pb-4">
        <DashboardStats stats={stats} />
        <div className="row">
          <div className="col-lg-8 mb-4 mb-lg-0">
            <RecentOrders orders={recentOrders} />
          </div>
          <div className="col-lg-4">
            <LowStockAlerts items={lowStockItems} />
            <RecentActivity activities={recentActivity} />
          </div>
        </div>
      </div>
    </S.PageLayout>
  );
};

export default DashboardPage;

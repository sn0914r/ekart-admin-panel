import styled from "@emotion/styled";
import {
  AnalyticsMetrics,
  RevenueChart,
  OrderStatusChart,
  TopProducts,
} from "../components";
import { useAnalyticsPageFlow } from "../hooks";
import { Loader, ErrorState } from "@shared/components";

const S = {
  PageLayout: styled.div`
    flex: 1;
    overflow-y: auto;
    margin: -24px;
    padding: 24px;
    display: flex;
    flex-direction: column;
  `,
  ChartColumn: styled.div`
    margin-bottom: 24px;

    @media (min-width: 992px) {
      margin-bottom: 0;
    }
  `,
};

const AnalyticsPage = () => {
  const {
    metrics,
    monthlyRevenue,
    orderStatusDistribution,
    topProducts,
    isLoading,
    isError,
    error,
    refetch,
  } = useAnalyticsPageFlow();

  if (isLoading) return <Loader />;

  if (isError) {
    return (
      <ErrorState
        title="Failed to load analytics"
        message={
          error?.message ||
          "An unexpected error occurred while fetching analytics data."
        }
        onRetry={refetch}
      />
    );
  }

  return (
    <S.PageLayout>
      <div className="container-fluid pb-4">
        <AnalyticsMetrics metrics={metrics} />

        <div className="row mb-3">
          <S.ChartColumn className="col-12 col-lg-8">
            <RevenueChart data={monthlyRevenue} />
          </S.ChartColumn>
          <div className="col-12 col-lg-4">
            <OrderStatusChart data={orderStatusDistribution} />
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <TopProducts products={topProducts} />
          </div>
        </div>
      </div>
    </S.PageLayout>
  );
};

export default AnalyticsPage;

import { useMemo } from "react";
import { useGetAnalyticsDataQuery } from "../analytics.query";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const EMPTY_METRICS = {
  totalRevenue: 0,
  totalPaidOrders: 0,
  averageOrderValue: 0,
};

const EMPTY_LIST = [];

export const useAnalyticsPageFlow = () => {
  const { data, isLoading, isError, error, refetch } =
    useGetAnalyticsDataQuery();

  const rawData = data?.data;

  // Memoize monthly revenue formatting for Recharts AreaChart
  const formattedMonthlyRevenue = useMemo(() => {
    if (!rawData?.monthlyRevenue || rawData.monthlyRevenue.length === 0) {
      return EMPTY_LIST;
    }

    return rawData.monthlyRevenue.map((item) => ({
      name: item._id?.month ? MONTH_NAMES[item._id.month - 1] : "Unknown",
      revenue: item.revenue || 0,
      orders: item.count || 0,
    }));
  }, [rawData?.monthlyRevenue]);

  // Memoize order status distribution formatting for Recharts PieChart
  const formattedOrderStatus = useMemo(() => {
    if (
      !rawData?.orderStatusDistribution ||
      rawData.orderStatusDistribution.length === 0
    ) {
      return EMPTY_LIST;
    }

    return rawData.orderStatusDistribution.map((item) => ({
      name: item._id || "UNKNOWN",
      value: item.count || 0,
    }));
  }, [rawData?.orderStatusDistribution]);

  return {
    metrics: rawData?.metrics || EMPTY_METRICS,
    monthlyRevenue: formattedMonthlyRevenue,
    orderStatusDistribution: formattedOrderStatus,
    topProducts: rawData?.topProducts || EMPTY_LIST,
    isLoading,
    isError,
    error,
    refetch,
  };
};

export default useAnalyticsPageFlow;


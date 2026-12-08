import { useGetDashboardDataQuery } from "../dashboard.query";

const EMPTY_STATS = {};
const EMPTY_LIST = [];

export const useDashboard = () => {
  const { data, isLoading, isError, error, refetch } =
    useGetDashboardDataQuery();

  return {
    stats: data?.data?.stats || EMPTY_STATS,
    recentOrders: data?.data?.recentOrders || EMPTY_LIST,
    lowStockItems: data?.data?.lowStockItems || EMPTY_LIST,
    recentActivity: data?.data?.recentActivity || EMPTY_LIST,
    isLoading,
    isError,
    error,
    refetch,
  };
};

export default useDashboard;

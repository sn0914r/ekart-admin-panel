import { useQuery } from "@tanstack/react-query";
import { getDashboardData } from "./dashboard.api";

export const DASHBOARD_QUERY_KEY = ["admin_dashboard"];

export const useGetDashboardDataQuery = () => {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEY,
    queryFn: ({ signal }) => getDashboardData(signal),
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
};

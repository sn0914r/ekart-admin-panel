import { useQuery } from "@tanstack/react-query";
import { getAnalyticsData } from "./analytics.api";

export const ANALYTICS_QUERY_KEY = ["analytics"];

export const useGetAnalyticsDataQuery = () => {
  return useQuery({
    queryKey: ANALYTICS_QUERY_KEY,
    queryFn: ({ signal }) => getAnalyticsData(signal),
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
};


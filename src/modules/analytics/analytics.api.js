import httpClient from "@lib/http";

export const getAnalyticsData = async (signal) => {
  return httpClient("/admin/analytics", {
    method: "GET",
    signal,
  });
};


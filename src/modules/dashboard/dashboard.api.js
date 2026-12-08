import httpClient from "@lib/http";

export const getDashboardData = async (signal) => {
  return httpClient("/admin/dashboard", {
    method: "GET",
    signal,
  });
};

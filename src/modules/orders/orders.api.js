import httpClient from "@lib/http";

export const getOrders = async (params = {}, signal) => {
  const {
    search = "",
    paymentStatus = "",
    orderStatus = "",
    shippingStatus = "",
    sort = "",
    page = 1,
    limit = 10,
  } = params;

  const searchParams = new URLSearchParams();
  if (search) searchParams.append("search", search);
  if (paymentStatus) searchParams.append("paymentStatus", paymentStatus);
  if (orderStatus) searchParams.append("orderStatus", orderStatus);
  if (shippingStatus) searchParams.append("shippingStatus", shippingStatus);
  if (sort) searchParams.append("sort", sort);
  if (page > 1) searchParams.append("page", page);
  if (limit) searchParams.append("limit", limit);

  const query = searchParams.toString() ? `?${searchParams.toString()}` : "";
  return await httpClient(`/admin/orders${query}`, {
    method: "GET",
    signal,
  });
};

export const getOrderById = async (orderId, signal) => {
  return await httpClient(`/admin/orders/${orderId}`, {
    method: "GET",
    signal,
  });
};

export const updateOrderShippingStatus = async ({ orderId, status }) => {
  return await httpClient(`/admin/orders/${orderId}`, {
    method: "PATCH",
    body: {
      shippingStatus: status,
    },
  });
};


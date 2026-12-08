import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import {
  getOrders,
  getOrderById,
  updateOrderShippingStatus,
} from "./orders.api";

export const ORDERS_QUERY_KEY = ["admin_orders"];

export const useOrdersQuery = (filters = {}) => {
  return useQuery({
    queryKey: [...ORDERS_QUERY_KEY, filters],
    queryFn: ({ signal }) => getOrders(filters, signal),
    placeholderData: keepPreviousData,
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
};

export const useGetOrderByIdQuery = (orderId) => {
  return useQuery({
    queryKey: [...ORDERS_QUERY_KEY, orderId],
    queryFn: ({ signal }) => getOrderById(orderId, signal),
    enabled: !!orderId,
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
};

export const useUpdateShippingMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateOrderShippingStatus,
    onSuccess: (_, variables) => {
      qc.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });

      if (variables?.orderId) {
        qc.invalidateQueries({
          queryKey: [...ORDERS_QUERY_KEY, variables.orderId],
        });
      }
    },
  });
};


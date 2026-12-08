import { useCallback } from "react";
import { toast } from "sonner";
import {
  useGetOrderByIdQuery,
  useUpdateShippingMutation,
} from "../orders.query";
import { SHIPPING_TRANSITIONS } from "../orders.constants";

const EMPTY_TRANSITIONS = [];

export const useOrderDetails = (orderId) => {
  const { data: serverOrder, isLoading, isError } = useGetOrderByIdQuery(orderId);
  const { mutate, isPending } = useUpdateShippingMutation();

  const handleTransition = useCallback(
    (newStatus) => {
      mutate(
        { orderId, status: newStatus },
        {
          onSuccess: () => {
            toast.success(`Shipping status updated to ${newStatus}`);
          },
          onError: (err) => {
            toast.error(err.message || "Failed to update shipping status");
          },
        }
      );
    },
    [orderId, mutate]
  );

  const order = serverOrder?.data;
  const currentShipping = order?.shippingStatus || "PENDING";
  const allowedTransitions =
    SHIPPING_TRANSITIONS[currentShipping] || EMPTY_TRANSITIONS;

  return {
    order,
    isLoading,
    isError,
    currentShipping,
    allowedTransitions,
    handleTransition,
    isUpdating: isPending,
  };
};

export default useOrderDetails;


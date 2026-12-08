import { useState, useEffect, useCallback } from "react";
import { useDebounce } from "@shared/hooks";
import { useOrdersQuery } from "../orders.query";

const EMPTY_ORDERS = [];

export const useOrderPageFlow = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const [filters, setFilters] = useState({
    paymentStatus: "",
    orderStatus: "",
    shippingStatus: "",
  });

  const [sorts, setSorts] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [activeOrderId, setActiveOrderId] = useState("");

  useEffect(() => {
    setPage(1);
  }, [debouncedSearchTerm, filters, sorts, limit]);

  const queryParams = {
    search: debouncedSearchTerm,
    ...filters,
    ...(sorts.length > 0 ? { sort: sorts.join(",") } : {}),
    page,
    limit,
  };

  const {
    data: serverOrders,
    isLoading,
    isError,
    error,
    refetch,
  } = useOrdersQuery(queryParams);

  const openOrderDetailsModal = useCallback((order) => {
    setActiveOrderId(order._id || order.orderId);
  }, []);

  const closeOrderDetailsModal = useCallback(() => {
    setActiveOrderId("");
  }, []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSort = useCallback((field, isMulti) => {
    setSorts((prevSorts) => {
      let newSorts = isMulti ? [...prevSorts] : [];

      const ascIndex = prevSorts.indexOf(field);
      const descIndex = prevSorts.indexOf(`-${field}`);

      if (ascIndex > -1) {
        if (isMulti) newSorts[ascIndex] = `-${field}`;
        else newSorts = [`-${field}`];
      } else if (descIndex > -1) {
        if (isMulti) newSorts.splice(descIndex, 1);
        else newSorts = [];
      } else {
        if (isMulti) newSorts.push(field);
        else newSorts = [field];
      }

      return newSorts;
    });
  }, []);

  const orders = serverOrders?.data || EMPTY_ORDERS;
  const pagination = serverOrders?.pagination || null;

  return {
    activeOrderId,
    orders,
    pagination,
    isLoading,
    isError,
    error,
    refetch,
    openOrderDetailsModal,
    closeOrderDetailsModal,
    searchTerm,
    setSearchTerm,
    filters,
    handleFilterChange,
    sorts,
    handleSort,
    page,
    setPage,
    limit,
    setLimit,
  };
};

export default useOrderPageFlow;


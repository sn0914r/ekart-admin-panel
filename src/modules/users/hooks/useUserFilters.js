import { useState, useCallback, useMemo } from "react";
import { useDebounce } from "@shared/hooks";

export const useUserFilters = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 400);

  const [filters, setFilters] = useState({
    role: "all",
    isActive: "all",
  });

  const [sorts, setSorts] = useState(["-createdAt"]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const queryParams = useMemo(
    () => ({
      page,
      limit,
      search: debouncedSearch,
      role: filters.role,
      isActive: filters.isActive,
      sort: sorts.length > 0 ? sorts.join(",") : "-createdAt",
    }),
    [page, limit, debouncedSearch, filters.role, filters.isActive, sorts],
  );

  const handleSearchChange = useCallback((val) => {
    setSearchTerm(val);
    setPage(1);
  }, []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  }, []);

  const handleSort = useCallback((field) => {
    setSorts((prevSorts) => {
      const isAsc = prevSorts.includes(field);
      const isDesc = prevSorts.includes(`-${field}`);

      if (!isAsc && !isDesc) {
        return [`-${field}`];
      }
      if (isDesc) {
        return [field];
      }
      return ["-createdAt"];
    });
    setPage(1);
  }, []);

  const handleLimitChange = useCallback((newLimit) => {
    setLimit(newLimit);
    setPage(1);
  }, []);

  return {
    searchTerm,
    setSearchTerm: handleSearchChange,
    filters,
    handleFilterChange,
    sorts,
    handleSort,
    page,
    setPage,
    limit,
    setLimit: handleLimitChange,
    queryParams,
  };
};

export default useUserFilters;

import { useGetUsersQuery } from "../users.query";
import useUserFilters from "./useUserFilters";
import useUserModals from "./useUserModals";

const EMPTY_USERS = [];

export const useUsersPageFlow = () => {
  const filterState = useUserFilters();
  const {
    data: serverResponse,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetUsersQuery(filterState.queryParams);
  const modalState = useUserModals();

  const users = serverResponse?.data || EMPTY_USERS;
  const pagination = serverResponse?.pagination || null;

  return {
    users,
    pagination,
    isLoading,
    isError,
    error,
    refetch,
    ...filterState,
    ...modalState,
  };
};

export default useUsersPageFlow;

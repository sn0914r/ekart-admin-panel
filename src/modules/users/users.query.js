import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { getUsers, getUserById, updateUser } from "./users.api";

export const USERS_QUERY_KEY = ["admin_users"];

const DEFAULT_STALE_TIME = 2 * 60 * 1000; // 2 minutes
const DEFAULT_GC_TIME = 5 * 60 * 1000; // 5 minutes

export const useGetUsersQuery = (params = {}) => {
  return useQuery({
    queryKey: [...USERS_QUERY_KEY, params],
    queryFn: ({ signal }) => getUsers(params, signal),
    placeholderData: keepPreviousData,
    staleTime: DEFAULT_STALE_TIME,
    gcTime: DEFAULT_GC_TIME,
  });
};

export const useGetUserByIdQuery = (userId) => {
  return useQuery({
    queryKey: [...USERS_QUERY_KEY, userId],
    queryFn: ({ signal }) => getUserById(userId, signal),
    enabled: Boolean(userId),
    staleTime: DEFAULT_STALE_TIME,
    gcTime: DEFAULT_GC_TIME,
  });
};

export const useUpdateUserMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUser,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
      if (variables?.userId) {
        queryClient.invalidateQueries({
          queryKey: [...USERS_QUERY_KEY, variables.userId],
        });
      }
    },
  });
};

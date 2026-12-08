import { useState, useCallback } from "react";
import { toast } from "sonner";
import { useUpdateUserMutation } from "../users.query";
import { useAuthStore } from "@app/store/authStore";
import { isSameUser } from "../users.constants";

export const useUserModals = () => {
  const currentAuthUser = useAuthStore((state) => state.user);

  const [activeDetailUserId, setActiveDetailUserId] = useState(null);
  const [roleEditUser, setRoleEditUser] = useState(null);
  const [confirmModalState, setConfirmModalState] = useState({
    isOpen: false,
    user: null,
    type: null, // "suspend" | "activate"
  });

  const { mutate: mutateUpdateUser, isPending: isUpdating } =
    useUpdateUserMutation();

  const handleViewUser = useCallback((user) => {
    setActiveDetailUserId(user?._id || user?.id || null);
  }, []);

  const handleCloseDetailModal = useCallback(() => {
    setActiveDetailUserId(null);
  }, []);

  const handleOpenStatusConfirm = useCallback(
    (user) => {
      const isSelf = isSameUser(currentAuthUser, user);

      if (isSelf) {
        toast.error("You cannot deactivate or suspend your own account");
        return;
      }

      setConfirmModalState({
        isOpen: true,
        user,
        type: user.isActive ? "suspend" : "activate",
      });
    },
    [currentAuthUser],
  );

  const handleCloseStatusConfirm = useCallback(() => {
    setConfirmModalState({
      isOpen: false,
      user: null,
      type: null,
    });
  }, []);

  const handleConfirmStatusToggle = useCallback(() => {
    const { user, type } = confirmModalState;
    if (!user) return;

    const newActiveState = type === "activate";

    mutateUpdateUser(
      {
        userId: user._id || user.id,
        payload: { isActive: newActiveState },
      },
      {
        onSuccess: () => {
          toast.success(
            newActiveState
              ? `Account for ${user.name} has been reactivated`
              : `Account for ${user.name} has been suspended`,
          );
          handleCloseStatusConfirm();
        },
        onError: (err) => {
          toast.error(err?.message || "Failed to update user status");
        },
      },
    );
  }, [confirmModalState, mutateUpdateUser, handleCloseStatusConfirm]);

  const handleOpenEditRole = useCallback(
    (user) => {
      const isSelf = isSameUser(currentAuthUser, user);

      if (isSelf) {
        toast.error("You cannot change or demote your own admin role");
        return;
      }

      setRoleEditUser(user);
    },
    [currentAuthUser],
  );

  const handleCloseEditRole = useCallback(() => {
    setRoleEditUser(null);
  }, []);

  const handleSaveRole = useCallback(
    ({ userId, role }) => {
      mutateUpdateUser(
        {
          userId,
          payload: { role },
        },
        {
          onSuccess: () => {
            toast.success("User role updated successfully");
            handleCloseEditRole();
          },
          onError: (err) => {
            toast.error(err?.message || "Failed to update user role");
          },
        },
      );
    },
    [mutateUpdateUser, handleCloseEditRole],
  );

  return {
    isUpdating,
    activeDetailUserId,
    setActiveDetailUserId,
    handleViewUser,
    handleCloseDetailModal,
    roleEditUser,
    handleOpenEditRole,
    handleCloseEditRole,
    handleSaveRole,
    confirmModalState,
    handleOpenStatusConfirm,
    handleCloseStatusConfirm,
    handleConfirmStatusToggle,
  };
};

export default useUserModals;

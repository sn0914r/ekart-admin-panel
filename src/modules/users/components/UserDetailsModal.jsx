import styled from "@emotion/styled";
import { Modal, Loader } from "@shared/components";
import { useGetUserByIdQuery } from "../users.query";
import { useAuthStore } from "@app/store/authStore";
import { useDocumentTitle } from "@shared/hooks";
import { isSameUser } from "../users.constants";
import UserProfileHeader from "./UserProfileHeader";
import UserStatsGrid from "./UserStatsGrid";
import UserRecentOrders from "./UserRecentOrders";
import UserModerationBar from "./UserModerationBar";

const S = {
  ModalContainer: styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 4px 0;
  `,
  LoaderWrapper: styled.div`
    height: 300px;
    position: relative;
  `,
  ErrorWrapper: styled.div`
    padding: 28px;
    text-align: center;
    color: var(--badge-red-text);
  `,
};

export const UserDetailsModal = ({
  isOpen,
  onClose,
  userId,
  onEditRole,
  onToggleStatus,
}) => {
  const currentAuthUser = useAuthStore((state) => state.user);
  const {
    data: response,
    isLoading,
    isError,
    error,
  } = useGetUserByIdQuery(userId);

  const detailData = response?.data;
  const user = detailData?.user;

  useDocumentTitle(isOpen && user?.name ? `${user.name} — Profile` : null);

  if (!isOpen) return null;

  const stats = detailData?.stats || {
    totalOrders: 0,
    totalSpent: 0,
    cartItemsCount: 0,
    wishlistItemsCount: 0,
  };
  const recentOrders = detailData?.recentOrders || [];

  const isSelf = isSameUser(currentAuthUser, user);
  const isSuspended = user?.isActive === false;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={user?.name ? `${user.name} — 360° Profile` : "User Overview"}
      maxWidth="850px"
    >
      {isLoading ? (
        <S.LoaderWrapper>
          <Loader />
        </S.LoaderWrapper>
      ) : isError || !user ? (
        <S.ErrorWrapper>
          {error?.message || "Failed to load user details"}
        </S.ErrorWrapper>
      ) : (
        <S.ModalContainer>
          <UserProfileHeader user={user} />
          <UserStatsGrid stats={stats} />
          <UserRecentOrders recentOrders={recentOrders} />
          <UserModerationBar
            user={user}
            isSelf={isSelf}
            isSuspended={isSuspended}
            onClose={onClose}
            onEditRole={onEditRole}
            onToggleStatus={onToggleStatus}
          />
        </S.ModalContainer>
      )}
    </Modal>
  );
};

export default UserDetailsModal;

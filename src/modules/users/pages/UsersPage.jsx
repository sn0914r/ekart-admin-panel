import styled from "@emotion/styled";
import {
  UsersHeader,
  UsersTable,
  UserDetailsModal,
  EditRoleModal,
} from "../components";
import {
  Pagination,
  ConfirmModal,
  Loader,
  ErrorState,
} from "@shared/components";
import { useUsersPageFlow } from "../hooks";

const S = {
  PageLayout: styled.div`
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  `,
  MainContentWrapper: styled.div`
    max-width: 1400px;
    width: 100%;
    margin: 0 auto;
    background: var(--surface);
    border: 0.5px solid var(--border);
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);
    display: flex;
    flex-direction: column;
    flex: 1;
    overflow: hidden;
  `,
};

const LIMIT_OPTIONS = [10, 20, 30, 50];

const UsersPage = () => {
  const {
    users,
    pagination,
    isLoading,
    isError,
    error,
    refetch,
    isUpdating,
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
    activeDetailUserId,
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
  } = useUsersPageFlow();

  const isSuspendingAction = confirmModalState.type === "suspend";

  return (
    <S.PageLayout>
      <S.MainContentWrapper>
        <UsersHeader
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filters={filters}
          onFilterChange={handleFilterChange}
        />

        {isLoading ? (
          <Loader />
        ) : isError ? (
          <ErrorState
            title="Failed to load users"
            message={
              error?.message ||
              "An unexpected error occurred while fetching users."
            }
            onRetry={refetch}
          />
        ) : (
          <>
            <UsersTable
              users={users}
              onView={handleViewUser}
              onEditRole={handleOpenEditRole}
              onToggleStatus={handleOpenStatusConfirm}
              sorts={sorts}
              onSort={handleSort}
              hasPagination={Boolean(pagination)}
            />

            {pagination && (
              <Pagination
                currentPage={page}
                totalPages={pagination.totalPages || 1}
                onPageChange={setPage}
                limit={limit}
                onLimitChange={setLimit}
                limitOptions={LIMIT_OPTIONS}
              />
            )}
          </>
        )}
      </S.MainContentWrapper>

      {/* User 360° Profile Modal */}
      {activeDetailUserId && (
        <UserDetailsModal
          isOpen={Boolean(activeDetailUserId)}
          onClose={handleCloseDetailModal}
          userId={activeDetailUserId}
          onEditRole={handleOpenEditRole}
          onToggleStatus={handleOpenStatusConfirm}
        />
      )}

      {/* Edit Role Dialog */}
      {roleEditUser && (
        <EditRoleModal
          key={roleEditUser._id || roleEditUser.id}
          isOpen={Boolean(roleEditUser)}
          onClose={handleCloseEditRole}
          user={roleEditUser}
          onSave={handleSaveRole}
          isPending={isUpdating}
        />
      )}

      {/* Suspend / Reactivate Confirmation Dialog */}
      <ConfirmModal
        isOpen={confirmModalState.isOpen}
        onClose={handleCloseStatusConfirm}
        onConfirm={handleConfirmStatusToggle}
        title={
          isSuspendingAction
            ? "Suspend User Account"
            : "Reactivate User Account"
        }
        message={
          isSuspendingAction
            ? `Are you sure you want to suspend access for ${confirmModalState.user?.name || "this user"}?`
            : `Are you sure you want to reactivate access for ${confirmModalState.user?.name || "this user"}?`
        }
        subMessage={
          isSuspendingAction
            ? "The user will immediately be logged out and cannot sign in until reactivated."
            : "The user will regain standard access to their account and purchases."
        }
        confirmText={
          isSuspendingAction ? "Yes, Suspend Account" : "Yes, Reactivate"
        }
        cancelText="Cancel"
        isDestructive={isSuspendingAction}
        isLoading={isUpdating}
      />
    </S.PageLayout>
  );
};

export default UsersPage;

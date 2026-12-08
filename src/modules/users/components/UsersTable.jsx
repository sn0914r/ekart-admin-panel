import * as S from "./UsersTable.styles";
import { isSameUser } from "../users.constants";
import { useAuthStore } from "@app/store/authStore";
import UserSortHeader from "./UserSortHeader";
import UserRow from "./UserRow";
import UsersTableEmptyState from "./UsersTableEmptyState";

// INFO: Re-export badges for other user components
export { RoleBadge, StatusBadge, IdText } from "./UsersTable.styles";

export const UsersTable = ({
  users = [],
  onView,
  onEditRole,
  onToggleStatus,
  sorts = [],
  onSort,
  hasPagination = false,
}) => {
  const currentAuthUser = useAuthStore((state) => state.user);

  if (!users || users.length === 0) {
    return <UsersTableEmptyState />;
  }

  return (
    <S.TableWrapper $hasPagination={hasPagination}>
      <S.DataTable>
        <thead>
          <tr>
            <UserSortHeader
              field="name"
              sorts={sorts}
              onSort={onSort}
              label="User"
              width="30%"
            />
            <S.Th $width="16%">Phone</S.Th>
            <UserSortHeader
              field="role"
              sorts={sorts}
              onSort={onSort}
              label="Role"
              width="14%"
            />
            <S.Th $width="14%">Status</S.Th>
            <UserSortHeader
              field="createdAt"
              sorts={sorts}
              onSort={onSort}
              label="Joined Date"
              width="14%"
            />
            <S.Th $align="right" $width="12%">
              Actions
            </S.Th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserRow
              key={user._id || user.id}
              user={user}
              isSelf={isSameUser(currentAuthUser, user)}
              onView={onView}
              onEditRole={onEditRole}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </tbody>
      </S.DataTable>
    </S.TableWrapper>
  );
};

export default UsersTable;

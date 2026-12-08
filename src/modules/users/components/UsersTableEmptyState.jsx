import { Users } from "lucide-react";
import * as S from "./UsersTable.styles";

export const UsersTableEmptyState = () => {
  return (
    <S.TableWrapper>
      <S.EmptyStateContainer>
        <Users size={48} strokeWidth={1.5} color="var(--muted)" />
        <S.EmptyStateTextGroup>
          <S.EmptyStateTitle>No users found</S.EmptyStateTitle>
          <S.EmptyStateSubtitle>
            Try adjusting your search query or filter options.
          </S.EmptyStateSubtitle>
        </S.EmptyStateTextGroup>
      </S.EmptyStateContainer>
    </S.TableWrapper>
  );
};

export default UsersTableEmptyState;

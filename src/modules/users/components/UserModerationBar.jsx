import styled from "@emotion/styled";
import { Shield, UserCheck, UserX } from "lucide-react";

const S = {
  ModerationBar: styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 12px;
    border-top: 1px solid var(--border);
    flex-wrap: wrap;
    gap: 12px;
  `,
  NoticeText: styled.span`
    font-size: 12px;
    color: var(--muted);
  `,
  ActionButtonGroup: styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    margin-left: auto;
  `,
  OutlineButton: styled.button`
    background: transparent;
    border: 1px solid var(--border);
    color: var(--text);
    padding: 7px 14px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;

    &:hover:not(:disabled) {
      background: var(--surface2);
      border-color: var(--accent);
      color: var(--accent);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
  DestructiveButton: styled.button`
    background: var(--badge-red-bg);
    border: 1px solid transparent;
    color: var(--badge-red-text);
    padding: 7px 14px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;

    &:hover:not(:disabled) {
      opacity: 0.85;
      border-color: var(--badge-red-text);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
  SuccessButton: styled.button`
    background: var(--badge-green-bg);
    border: 1px solid transparent;
    color: var(--badge-green-text);
    padding: 7px 14px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;

    &:hover:not(:disabled) {
      opacity: 0.85;
      border-color: var(--badge-green-text);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
};

export const UserModerationBar = ({
  user,
  isSelf,
  isSuspended,
  onClose,
  onEditRole,
  onToggleStatus,
}) => {
  return (
    <S.ModerationBar>
      {isSelf ? (
        <S.NoticeText>
          You are viewing your own admin profile. Self-moderation actions are
          disabled.
        </S.NoticeText>
      ) : (
        <S.NoticeText>
          Manage user permissions and account access state safely.
        </S.NoticeText>
      )}

      <S.ActionButtonGroup>
        <S.OutlineButton
          type="button"
          onClick={() => {
            onClose();
            onEditRole(user);
          }}
          disabled={isSelf}
        >
          <Shield size={14} />
          Change Role
        </S.OutlineButton>

        {isSuspended ? (
          <S.SuccessButton
            type="button"
            onClick={() => {
              onClose();
              onToggleStatus(user);
            }}
            disabled={isSelf}
          >
            <UserCheck size={14} />
            Reactivate Account
          </S.SuccessButton>
        ) : (
          <S.DestructiveButton
            type="button"
            onClick={() => {
              onClose();
              onToggleStatus(user);
            }}
            disabled={isSelf}
          >
            <UserX size={14} />
            Suspend Account
          </S.DestructiveButton>
        )}
      </S.ActionButtonGroup>
    </S.ModerationBar>
  );
};

export default UserModerationBar;

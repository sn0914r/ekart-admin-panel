import { useState } from "react";
import styled from "@emotion/styled";
import { toast } from "sonner";
import { Modal } from "@shared/components";
import { USER_ROLES } from "../users.constants";
import { editUserRoleSchema } from "../users.schema";

const S = {
  FormContainer: styled.form`
    display: flex;
    flex-direction: column;
    gap: 18px;
  `,
  RoleOptionsGroup: styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
  `,
  RoleOptionCard: styled.label`
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 8px;
    border: 1px solid
      ${(props) => (props.$isSelected ? "var(--accent)" : "var(--border)")};
    background: ${(props) =>
      props.$isSelected ? "var(--accent-light)" : "var(--surface)"};
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      border-color: var(--accent);
    }

    input[type="radio"] {
      margin-top: 3px;
      accent-color: var(--accent);
      cursor: pointer;
    }
  `,
  RoleTextGroup: styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
  `,
  RoleTitle: styled.span`
    font-size: 13px;
    font-weight: 600;
    color: var(--text);
  `,
  RoleDesc: styled.span`
    font-size: 11px;
    color: var(--muted);
  `,
  WarningNote: styled.div`
    font-size: 12px;
    color: var(--muted);
    background: var(--surface2);
    border: 1px solid var(--border);
    padding: 10px 12px;
    border-radius: 6px;
    line-height: 1.4;
  `,
  ModalActions: styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 6px;
  `,
  CancelButton: styled.button`
    background: transparent;
    border: 1px solid var(--border);
    color: var(--text);
    padding: 8px 16px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;

    &:hover:not(:disabled) {
      background: var(--surface2);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
  SubmitButton: styled.button`
    background: var(--accent);
    border: 1px solid transparent;
    color: #ffffff;
    padding: 8px 18px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;

    &:hover:not(:disabled) {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
};

const ROLE_OPTIONS = [
  {
    id: USER_ROLES.USER,
    title: "Customer (Standard User)",
    description:
      "Can browse store, add to cart, and place orders. No admin access.",
  },
  {
    id: USER_ROLES.ADMIN,
    title: "Administrator (Full Access)",
    description:
      "Can manage products, orders, users, and modify all system data.",
  },
  {
    id: USER_ROLES.DEMO_ADMIN,
    title: "Demo Administrator (Read-Only)",
    description:
      "Can view admin dashboards and reports, but modification requests are blocked.",
  },
];

export const EditRoleModal = ({
  isOpen,
  onClose,
  user,
  onSave,
  isPending = false,
}) => {
  const [selectedRole, setSelectedRole] = useState(
    user?.role || USER_ROLES.USER,
  );

  if (!isOpen || !user) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const validation = editUserRoleSchema.safeParse({ role: selectedRole });
    if (!validation.success) {
      const errorMessage =
        validation.error.errors[0]?.message || "Invalid role selected";
      toast.error(errorMessage);
      return;
    }

    onSave({ userId: user._id || user.id, role: selectedRole });
  };

  const isUnchanged = selectedRole === user.role;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Change Role: ${user.name || "User"}`}
      maxWidth="500px"
    >
      <S.FormContainer onSubmit={handleSubmit}>
        <S.RoleOptionsGroup>
          {ROLE_OPTIONS.map((opt) => (
            <S.RoleOptionCard
              key={opt.id}
              $isSelected={selectedRole === opt.id}
            >
              <input
                type="radio"
                name="role"
                value={opt.id}
                checked={selectedRole === opt.id}
                onChange={() => setSelectedRole(opt.id)}
                disabled={isPending}
              />
              <S.RoleTextGroup>
                <S.RoleTitle>{opt.title}</S.RoleTitle>
                <S.RoleDesc>{opt.description}</S.RoleDesc>
              </S.RoleTextGroup>
            </S.RoleOptionCard>
          ))}
        </S.RoleOptionsGroup>

        <S.WarningNote>
          <strong>Security note:</strong> Updating a user&apos;s role may
          invalidate their active sessions and require them to sign in again to
          receive new permissions.
        </S.WarningNote>

        <S.ModalActions>
          <S.CancelButton type="button" onClick={onClose} disabled={isPending}>
            Cancel
          </S.CancelButton>
          <S.SubmitButton type="submit" disabled={isPending || isUnchanged}>
            {isPending ? "Updating Role..." : "Save Role"}
          </S.SubmitButton>
        </S.ModalActions>
      </S.FormContainer>
    </Modal>
  );
};

export default EditRoleModal;

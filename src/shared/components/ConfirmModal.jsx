import styled from "@emotion/styled";
import { AlertTriangle } from "lucide-react";
import Modal from "./Modal";

const S = {
  ConfirmContent: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 10px 0;
  `,
  IconWrapper: styled.div`
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: var(--badge-red-bg);
    color: var(--badge-red-text);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
  `,
  MessageText: styled.h3`
    font-size: 15px;
    font-weight: 500;
    color: var(--text);
    margin: 0 0 8px 0;
  `,
  SubText: styled.p`
    font-size: 13px;
    color: var(--muted);
    margin: 0 0 24px 0;
    max-width: 90%;
    line-height: 1.5;
  `,
  ButtonGroup: styled.div`
    display: flex;
    gap: 12px;
    width: 100%;
  `,
  CancelButton: styled.button`
    flex: 1;
    background: var(--surface2);
    color: var(--text);
    border: 0.5px solid var(--border);
    height: 40px;
    border-radius: 8px;
    font-weight: 500;
    font-size: 13px;
    cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
    font-family: inherit;
    transition: all 0.2s ease;

    &:hover {
      background: var(--border);
    }
  `,
  ConfirmButton: styled.button`
    flex: 1;
    background: ${(props) =>
      props.$isDestructive ? "var(--badge-red-text)" : "var(--accent)"};
    color: #ffffff;
    border: none;
    height: 40px;
    border-radius: 8px;
    font-weight: 500;
    font-size: 13px;
    cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
    opacity: ${(props) => (props.disabled ? 0.7 : 1)};
    font-family: inherit;
    transition: all 0.2s ease;

    &:hover {
      opacity: ${(props) => (props.disabled ? 0.7 : 0.88)};
    }
  `,
};

const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  subMessage = "This action cannot be undone.",
  confirmText = "Yes, Confirm",
  cancelText = "Cancel",
  isDestructive = true,
  isLoading = false,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="400px">
      <S.ConfirmContent>
        {isDestructive && (
          <S.IconWrapper>
            <AlertTriangle size={24} />
          </S.IconWrapper>
        )}
        <S.MessageText>{message}</S.MessageText>
        {subMessage && <S.SubText>{subMessage}</S.SubText>}

        <S.ButtonGroup>
          <S.CancelButton onClick={onClose} disabled={isLoading}>
            {cancelText}
          </S.CancelButton>
          <S.ConfirmButton
            onClick={onConfirm}
            $isDestructive={isDestructive}
            disabled={isLoading}
          >
            {isLoading ? "Processing..." : confirmText}
          </S.ConfirmButton>
        </S.ButtonGroup>
      </S.ConfirmContent>
    </Modal>
  );
};

export default ConfirmModal;

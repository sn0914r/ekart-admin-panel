import styled from "@emotion/styled";
import { Lock } from "lucide-react";
import { useLoginForm } from "../hooks";

const S = {
  FormContainer: styled.div`
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
  `,
  LoginHeader: styled.div`
    margin-bottom: 48px;
  `,
  IconWrapper: styled.div`
    width: 48px;
    height: 48px;
    background: var(--accent);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
  `,
  AdminBadge: styled.div`
    display: inline-block;
    background: var(--surface2);
    border: 1px solid var(--border);
    padding: 6px 12px;
    border-radius: 8px;
    margin-bottom: 16px;
  `,
  BadgeText: styled.span`
    display: block;
    font-size: 10px;
    font-weight: 700;
    color: var(--accent);
    letter-spacing: 0.5px;
    line-height: 1.2;
  `,
  LoginTitle: styled.h1`
    font-size: 28px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 8px;
    margin-top: 24px;
  `,
  LoginSubtitle: styled.p`
    font-size: 14px;
    color: var(--muted);
  `,
  Form: styled.form`
    display: flex;
    flex-direction: column;
    gap: 20px;
  `,
  FormGroup: styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
  `,
  Label: styled.label`
    font-size: 13px;
    font-weight: 500;
    color: var(--text);
  `,
  Input: styled.input`
    width: 100%;
    padding: 12px 16px;
    font-size: 14px;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--surface2);
    color: var(--text);
    font-family: inherit;
    transition: all 0.2s ease;

    &:focus {
      outline: none;
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-light);
    }
  `,
  ErrorText: styled.span`
    font-size: 12px;
    color: var(--badge-red-text);
    margin-top: 4px;
  `,
  SubmitButton: styled.button`
    background: var(--accent);
    color: #ffffff;
    border: none;
    font-size: 14px;
    font-weight: 600;
    padding: 14px;
    border-radius: 8px;
    cursor: pointer;
    font-family: inherit;
    transition:
      opacity 0.2s ease,
      transform 0.1s ease;
    margin-top: 16px;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover:not(:disabled) {
      opacity: 0.9;
    }

    &:active:not(:disabled) {
      transform: scale(0.98);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
};

const LoginForm = () => {
  const { register, errors, isPending, onSubmit } = useLoginForm();

  return (
    <S.FormContainer>
      <S.LoginHeader>
        <S.IconWrapper>
          <Lock size={24} color="white" />
        </S.IconWrapper>

        <S.AdminBadge>
          <S.BadgeText>EKART | ADMIN PANEL</S.BadgeText>
        </S.AdminBadge>

        <S.LoginTitle>Welcome back</S.LoginTitle>
        <S.LoginSubtitle>Sign in to access your account</S.LoginSubtitle>
      </S.LoginHeader>

      <S.Form onSubmit={onSubmit}>
        <S.FormGroup>
          <S.Label htmlFor="email">Email address</S.Label>
          <S.Input
            id="email"
            type="email"
            placeholder="admin@ekart.com"
            autoComplete="username"
            {...register("email")}
            disabled={isPending}
          />
          {errors.email && <S.ErrorText>{errors.email.message}</S.ErrorText>}
        </S.FormGroup>

        <S.FormGroup>
          <S.Label htmlFor="password">Password</S.Label>
          <S.Input
            id="password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            {...register("password")}
            disabled={isPending}
          />
          {errors.password && (
            <S.ErrorText>{errors.password.message}</S.ErrorText>
          )}
        </S.FormGroup>

        <S.SubmitButton type="submit" disabled={isPending}>
          {isPending ? "Signing in..." : "Sign in"}
        </S.SubmitButton>
      </S.Form>
    </S.FormContainer>
  );
};

export default LoginForm;
